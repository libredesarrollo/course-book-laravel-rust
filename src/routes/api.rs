use laravel::auth::Authenticate;
use laravel::prelude::*;
use laravel::routing::{Action, resource};
use serde_json::json;

use crate::http::guards::ApiTokens;
use crate::http::handlers::api::{categories, posts, users};
use crate::http::middleware::generate_slug;

pub fn routes(route: &mut Router) {
    route.get("/version", async || Json(json!({ "laravel": laravel::VERSION })));
    route.post("/login", users::login);

    route.get("/categories/all", categories::all);
    resource!(categories)
        .middleware(generate_slug)
        .middleware_for(
            [Action::Store, Action::Update, Action::Destroy],
            Authenticate::via::<ApiTokens>(),
        );

    route.get("/posts/all", posts::all);
    resource!(posts)
        .middleware(generate_slug)
        .middleware_for(
            [Action::Store, Action::Update, Action::Destroy],
            Authenticate::via::<ApiTokens>(),
        );

    route
        .middleware(Authenticate::via::<ApiTokens>())
        .group(|route| {
            route.delete("/logout/{token_id}", users::logout);
        });

    route.fallback(async || laravel::abort(404));
}
