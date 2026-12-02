use laravel::prelude::*;
use laravel::routing::resource;

use crate::http::handlers::{categories, welcome};

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);

    resource!(categories);

    route.fallback(async || laravel::abort(404));
}
