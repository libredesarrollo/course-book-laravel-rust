use laravel::http::UploadedFile;
use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::storage;

use crate::models::{Category, Post};

const UPLOAD_DISK: &str = "uploads";
const UPLOAD_DIRECTORY: &str = "post";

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
    #[fill(skip)]
    #[validate(mimes("jpg", "jpeg", "png", "gif"), max_kilobytes(10240))]
    pub image: Option<UploadedFile>,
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
    #[fill(skip)]
    #[validate(mimes("jpg", "jpeg", "png", "gif"), max_kilobytes(10240))]
    pub image: Option<UploadedFile>,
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
    let mut post = create!(Post { ..&form }).await?;

    if let Some(image) = &form.image {
        save_image(&mut post, image).await?;
    }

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
    update!(post { ..&form }).await?;

    if let Some(image) = &form.image {
        save_image(&mut post, image).await?;
    }

    inertia::flash("success", "Post updated.")?;

    Ok(redirect!(show, &post))
}

pub async fn destroy(post: Post) -> laravel::Result<Redirect> {
    post.delete().await?;

    inertia::flash("success", "Post deleted.")?;

    Ok(redirect!(index))
}

async fn save_image(post: &mut Post, image: &UploadedFile) -> laravel::Result<()> {
    let disk = storage::disk(UPLOAD_DISK)?;

    if let Some(previous) = post.image.as_deref().filter(|name| !name.is_empty()) {
        disk.delete(&format!("{UPLOAD_DIRECTORY}/{previous}")).await?;
    }

    let path = image.store(UPLOAD_DIRECTORY).disk(UPLOAD_DISK).await?;
    let filename = path.rsplit('/').next().unwrap_or(&path);

    post.update().image(filename.to_string()).await?;

    Ok(())
}

async fn categories() -> laravel::Result<Vec<Category>> {
    Category::query().order_by(Category::title.asc()).get().await
}
