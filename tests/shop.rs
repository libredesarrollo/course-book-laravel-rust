use std::collections::BTreeMap;

use app::models::{Category, Post, PostType, User};
use laravel::model::create;
use laravel::testing::prelude::*;

async fn advert() -> laravel::Result<Post> {
    let category = Category::factory().create().await?;

    create!(Post {
        category: &category,
        title: "Advert Alpha",
        slug: "advert-alpha",
        description: "A product for sale.",
        post_type: PostType::Advert
    })
    .await
}

#[laravel::test]
async fn the_shop_page_renders_an_empty_cart(app: Application) {
    app.get("/shop")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Shop/Index")
        .equals("cart", json!({}));
}

#[laravel::test]
async fn a_guest_can_add_an_item_to_the_cart(app: Application) -> laravel::Result<()> {
    let post = advert().await?;

    let response = app
        .post(format!("/shop/add/{}/2", post.id))
        .from("/blog/advert-alpha")
        .await;

    response.assert_redirect_back();
    response.assert_session_where("cart", |cart: BTreeMap<i64, i64>| cart.get(&post.id) == Some(&2));

    app.get("/shop")
        .with_cookies_from(&response)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Shop/Index")
        .satisfies("cart", |cart: serde_json::Value| {
            cart[post.id.to_string()][0]["title"] == "Advert Alpha" && cart[post.id.to_string()][1] == 2
        });

    Ok(())
}

#[laravel::test]
async fn updating_the_count_replaces_the_session_value(app: Application) -> laravel::Result<()> {
    let post = advert().await?;

    let first = app.post(format!("/shop/add/{}/2", post.id)).await;
    first.assert_session_where("cart", |cart: BTreeMap<i64, i64>| cart.get(&post.id) == Some(&2));

    let second = app
        .post(format!("/shop/add/{}/5", post.id))
        .with_cookies_from(&first)
        .await;
    second.assert_session_where("cart", |cart: BTreeMap<i64, i64>| cart.get(&post.id) == Some(&5));

    app.post(format!("/shop/add/{}/0", post.id))
        .with_cookies_from(&second)
        .await
        .assert_session_where("cart", |cart: BTreeMap<i64, i64>| cart.is_empty());

    Ok(())
}

#[laravel::test]
async fn a_signed_in_user_cart_is_persisted(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let post = advert().await?;

    app.post(format!("/shop/add/{}/3", post.id))
        .from("/shop")
        .acting_as(&user)
        .await
        .assert_redirect_back();

    app.assert_database_has(
        "shopping_carts",
        json!({
            "user_id": user.id,
            "post_id": post.id,
            "count": 3,
        }),
    )
    .await;

    app.assert_database_count("shopping_carts", 1).await;

    Ok(())
}

#[laravel::test]
async fn removing_the_last_item_deletes_the_database_row(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let post = advert().await?;

    let added = app
        .post(format!("/shop/add/{}/3", post.id))
        .from("/shop")
        .acting_as(&user)
        .await;

    app.post(format!("/shop/add/{}/0", post.id))
        .from("/shop")
        .with_cookies_from(&added)
        .acting_as(&user)
        .await
        .assert_redirect_back();

    app.assert_database_empty("shopping_carts").await;

    Ok(())
}

#[laravel::test]
async fn an_advert_post_exposes_the_cart_on_its_page(app: Application) -> laravel::Result<()> {
    let post = advert().await?;

    let response = app.post(format!("/shop/add/{}/2", post.id)).await;

    app.get(format!("/blog/{}", post.slug))
        .with_cookies_from(&response)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Blog/Show")
        .equals("post.type", "advert")
        .satisfies("cart", |cart: serde_json::Value| cart[post.id.to_string()][1] == 2);

    Ok(())
}

#[laravel::test]
async fn adding_an_unknown_post_returns_not_found(app: Application) {
    app.post("/shop/add/9999/1").await.assert_not_found();
}
