use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::prelude::*;
use laravel::routing::resource;

use crate::http::handlers::{auth, blog, categories, contact, dashboard, posts, shop, todos, welcome};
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

        route.prefix("todo").group(|route| {
            route.get("/", todos::index);
            route.post("/", todos::store);
            route.put("/status/{todo}", todos::status);
            route.post("/order", todos::order);
            route.delete("/destroy-all", todos::destroy_all);
            route.put("/{todo}", todos::update);
            route.delete("/{todo}", todos::destroy);
        });
    });

    route.middleware(Authenticate).group(|route| {
        route.prefix("contact").group(|route| {
            route.get("/contact-general/create", contact::general::create);
            route.post("/contact-general", contact::general::store);
            route.get("/contact-general/{contact_general}/edit", contact::general::edit);
            route.put("/contact-general/{contact_general}", contact::general::update);

            // route.get("/contact-company/create", contact::company::create);
            route.post("/contact-company", contact::company::store);
            // route.get("/contact-company/{contact_company}/edit", contact::company::edit);
            route.put("/contact-company/{contact_company}", contact::company::update);

            // route.get("/contact-person/create", contact::person::create);
            route.post("/contact-person", contact::person::store);
            // route.get("/contact-person/{contact_person}/edit", contact::person::edit);
            route.put("/contact-person/{contact_person}", contact::person::update);

            // route.get("/contact-detail/create", contact::detail::create);
            route.post("/contact-detail", contact::detail::store);
            // route.get("/contact-detail/{contact_detail}/edit", contact::detail::edit);
            route.put("/contact-detail/{contact_detail}", contact::detail::update);
        });
    });

    route.middleware((Authenticate, require_admin)).group(|route| {
        resource!(categories);
        resource!(posts);
    });

    route.prefix("blog").group(|route| {
        // laravel db:seed posts
        route.get("/", blog::index);
        route.get("/infinite-scroll/posts", blog::infinite_scroll);
        route.get("/{post:slug}", blog::show);
    });

    route.prefix("shop").group(|route| {
        route.get("/", shop::index);
        route.post("/add/{post}/{count}", shop::add);
    });

    route.fallback(async || laravel::abort(404));
}
