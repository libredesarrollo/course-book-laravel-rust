use std::collections::BTreeMap;

use laravel::inertia::{self, Page, props};
use laravel::model::create;
use laravel::prelude::*;

use crate::models::{Post, ShoppingCart, User};

pub async fn index() -> Page {
    inertia::render("Shop/Index", props! {})
}

pub async fn add(Params((post_id, count)): Params<(i64, i64)>, request: Request) -> laravel::Result<Redirect> {
    let user: Option<User> = request.user().await?;
    let post = Post::find_or_fail(post_id).await?;
    let session = request.session()?;

    let mut cart: BTreeMap<i64, i64> = session.get(ShoppingCart::SESSION_KEY).unwrap_or_default();

    if count <= 0 {
        if cart.remove(&post.id).is_some() {
            session.put(ShoppingCart::SESSION_KEY, &cart);
            save_db(&cart, user.as_ref()).await?;
            session.flash("success", "Cart updated.");
        }

        return Ok(Redirect::back());
    }

    cart.insert(post.id, count);
    session.put(ShoppingCart::SESSION_KEY, &cart);
    save_db(&cart, user.as_ref()).await?;
    session.flash("success", "Cart updated.");

    Ok(Redirect::back())
}

async fn save_db(cart: &BTreeMap<i64, i64>, user: Option<&User>) -> laravel::Result<()> {
    let Some(user) = user else {
        return Ok(());
    };

    let control = laravel::now().timestamp().as_second();
    let post_ids = cart.keys().copied().collect::<Vec<_>>();

    for (post_id, count) in cart {
        if Post::find(*post_id).await?.is_some() {
            ShoppingCart::update_or_create(
                ShoppingCart::user_id.eq(user.id) & ShoppingCart::post_id.eq(*post_id),
                create!(ShoppingCart {
                    count: *count,
                    control,
                    ..
                }),
            )
            .await?;
        }
    }

    ShoppingCart::query()
        .filter(ShoppingCart::user_id.eq(user.id) & ShoppingCart::post_id.is_not_in(&post_ids))
        .delete()
        .await?;

    Ok(())
}
