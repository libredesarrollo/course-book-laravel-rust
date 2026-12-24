mod admin;
mod handle_inertia_requests;
mod slug_from_title;

use laravel::http::{Next, middleware};
use laravel::prelude::*;

pub use admin::require_admin;
pub use handle_inertia_requests::HandleInertiaRequests;
pub use slug_from_title::generate_slug;

#[middleware]
pub async fn example_middleware(request: Request, next: Next) -> Response {
    next.run(request).await
}
