use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::prelude::*;
use laravel::routing::resource;

use crate::http::handlers::{auth, categories, dashboard, posts, welcome};
use crate::http::middleware::require_admin;

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);

    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.get("/login", auth::show_login);
        route.post("/login", auth::login);
        route.get("/register", auth::show_register);
        route.post("/register", auth::register);
    });

    route.middleware(Authenticate).group(|route| {
        route.get("/dashboard", dashboard::show);
        route.post("/logout", auth::logout);
    });

    route.middleware((Authenticate, require_admin)).group(|route| {
        resource!(categories);
        resource!(posts);
    });

    route.fallback(async || laravel::abort(404));
}
