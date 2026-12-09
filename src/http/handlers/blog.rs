use laravel::inertia::{self, Page, props};
use laravel::pagination::Paginator;
use laravel::prelude::*;
use laravel::time::civil::Date;
use serde::Serialize;

use crate::models::{Category, Post, PostType};

#[laravel::query]
#[derive(Clone, Serialize)]
pub struct BlogFilters {
    #[serde(rename = "type")]
    pub post_type: Option<PostType>,
    pub category_id: Option<i64>,
    pub search: Option<String>,
    pub from: Option<Date>,
    pub to: Option<Date>,
    pub sort_column: Option<String>,
    pub sort_direction: Option<String>,
}

pub async fn index(Query(filters): Query<BlogFilters>) -> laravel::Result<Page> {
    let deferred = filters.clone();

    Ok(inertia::render(
        "Blog/Index",
        props! {
            posts => inertia::defer(async move || filtered_posts(deferred).await),
            categories => inertia::once(async || {
                Category::query()
                    .order_by(Category::title.asc())
                    .get()
                    .await
            }),
            filters,
        },
    ))
}

pub async fn show(mut post: Post) -> laravel::Result<Page> {
    post.load(Post::category).await?;

    Ok(inertia::render("Blog/Show", props! { post }))
}

pub async fn infinite_scroll() -> Page {
    inertia::render(
        "Blog/InfiniteScroll",
        props! {
            posts => inertia::scroll_with(async || {
                Post::query()
                    .with(Post::category)
                    .order_by(Post::id.desc())
                    .paginate(10)
                    .await
            }),
        },
    )
}

async fn filtered_posts(filters: BlogFilters) -> laravel::Result<Paginator<Post>> {
    let mut posts = Post::query().with(Post::category);

    if let Some(post_type) = filters.post_type {
        posts = posts.filter(Post::post_type.eq(post_type));
    }

    if let Some(category_id) = filters.category_id {
        posts = posts.filter(Post::category_id.eq(category_id));
    }

    if let Some(search) = filters
        .search
        .as_deref()
        .map(str::trim)
        .filter(|search| !search.is_empty())
    {
        posts = posts.filter(Post::title.contains(search) | Post::description.contains(search));
    }

    if let Some(from) = filters.from {
        posts = posts.filter(Post::date.ge(from));
    }

    if let Some(to) = filters.to {
        posts = posts.filter(Post::date.le(to));
    }

    let ascending = filters.sort_direction.as_deref() == Some("asc");

    posts = match filters.sort_column.as_deref() {
        Some("id") if ascending => posts.order_by(Post::id.asc()),
        Some("id") => posts.order_by(Post::id.desc()),
        Some("title") if ascending => posts.order_by(Post::title.asc()),
        Some("title") => posts.order_by(Post::title.desc()),
        Some("date") if ascending => posts.order_by(Post::date.asc()),
        Some("date") => posts.order_by(Post::date.desc()),
        Some("created_at") if ascending => posts.order_by(Post::created_at.asc()),
        Some("created_at") => posts.order_by(Post::created_at.desc()),
        _ if ascending => posts.order_by(Post::created_at.asc()),
        _ => posts.order_by(Post::created_at.desc()),
    };

    posts.paginate(15).await.map(|posts| posts.with_query_string())
}
