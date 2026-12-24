use laravel::http::{Next, Request, Response, middleware};
use laravel::prelude::*;
use serde_json::Value;

#[middleware]
pub async fn generate_slug(mut request: Request, next: Next) -> Response {
    request.transform_input(|input| {
        let has_slug = input
            .get("slug")
            .and_then(Value::as_str)
            .is_some_and(|slug| !slug.trim().is_empty());

        if has_slug {
            return;
        }

        if let Some(slug) = input
            .get("title")
            .and_then(Value::as_str)
            .map(|title| title.slug())
        {
            input.insert("slug".to_owned(), Value::String(slug));
        }
    });

    next.run(request).await
}
