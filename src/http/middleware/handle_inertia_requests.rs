use std::collections::BTreeMap;

use laravel::inertia::{self, Props, props};
use laravel::prelude::*;

use crate::models::{Post, ShoppingCart, User};

pub struct HandleInertiaRequests;

impl inertia::Middleware for HandleInertiaRequests {
    async fn share(&self, request: &Request) -> laravel::Result<Props> {
        let user: Option<User> = request.user().await?;
        let cart = shared_cart(request).await?;

        Ok(props! {
            name => laravel::config().app.name.clone(),
            user => user,
            status => request.session().ok().and_then(|session| session.get::<String>("status")),
            cart => cart,
        })
    }

    fn configure(&self, config: inertia::Config) -> inertia::Config {
        config.encrypt_history(true)
    }

    fn error_page(&self) -> Option<&str> {
        Some("Error")
    }
}

async fn shared_cart(request: &Request) -> laravel::Result<BTreeMap<i64, (Post, i64)>> {
    let counts: BTreeMap<i64, i64> = request
        .session()
        .ok()
        .and_then(|session| session.get(ShoppingCart::SESSION_KEY))
        .unwrap_or_default();

    if counts.is_empty() {
        return Ok(BTreeMap::new());
    }

    let posts = Post::query()
        .filter(Post::id.is_in(counts.keys().copied()))
        .get()
        .await?;

    Ok(posts
        .into_iter()
        .filter_map(|post| counts.get(&post.id).map(|count| (post.id, (post, *count))))
        .collect())
}
