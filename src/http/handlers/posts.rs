use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::{Category, Post};

#[laravel::input(fills = Post)]
#[validate(anyone)]
pub struct StorePost {
    #[validate(required, max_length(255))]
    pub title: String,
    #[transform(lowercase)]
    #[validate(required, max_length(255), alpha_dash, unique(Post::slug))]
    pub slug: String,
    #[validate(required, exists(Category::id))]
    pub category_id: i64,
    #[validate(required)]
    pub description: String,
    #[serde(default)]
    pub posted: bool,
}

#[laravel::input(fills = Post)]
#[validate(anyone)]
pub struct UpdatePost {
    #[validate(required, max_length(255))]
    pub title: String,
    #[transform(lowercase)]
    #[validate(required, max_length(255), alpha_dash, unique(Post::slug, ignore = route("post")))]
    pub slug: String,
    #[validate(required, exists(Category::id))]
    pub category_id: i64,
    #[validate(required)]
    pub description: String,
    #[serde(default)]
    pub posted: bool,
}

pub async fn index() -> laravel::Result<Page> {
    let posts = Post::query()
        .with(Post::category)
        .order_by(Post::created_at.desc())
        .get()
        .await?;

    Ok(inertia::render("Posts/Index", props! { posts }))
}

pub async fn create() -> laravel::Result<Page> {
    let categories = categories().await?;

    Ok(inertia::render("Posts/Create", props! { categories }))
}

pub async fn store(Valid(form): Valid<StorePost>) -> laravel::Result<Redirect> {
    let post = create!(Post { ..form }).await?;

    inertia::flash("success", "Post created.")?;

    Ok(redirect!(show, &post))
}

pub async fn show(mut post: Post) -> laravel::Result<Page> {
    post.load(Post::category).await?;

    Ok(inertia::render("Posts/Show", props! { post }))
}

pub async fn edit(post: Post) -> laravel::Result<Page> {
    let categories = categories().await?;

    Ok(inertia::render("Posts/Edit", props! { post, categories }))
}

pub async fn update(mut post: Post, Valid(form): Valid<UpdatePost>) -> laravel::Result<Redirect> {
    update!(post { ..form }).await?;

    inertia::flash("success", "Post updated.")?;

    Ok(redirect!(show, &post))
}

pub async fn destroy(post: Post) -> laravel::Result<Redirect> {
    post.delete().await?;

    inertia::flash("success", "Post deleted.")?;

    Ok(redirect!(index))
}

async fn categories() -> laravel::Result<Vec<Category>> {
    Category::query().order_by(Category::title.asc()).get().await
}
