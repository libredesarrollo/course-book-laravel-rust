use laravel::http::{Created, Json, NoContent};
use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::time::civil::Date;

use crate::models::{Category, Post, PostType};

#[laravel::input]
#[validate(authenticated)]
pub struct StorePost {
    #[validate(required, min_length(3), max_length(255))]
    pub title: String,
    #[serde(default)]
    #[transform(lowercase)]
    #[validate(required, min_length(3), max_length(255), alpha_dash, unique(Post::slug))]
    pub slug: String,
    #[validate(required, exists(Category::id))]
    pub category_id: i64,
    #[validate(required, min_length(3))]
    pub description: String,
    #[serde(default, rename = "type")]
    pub post_type: PostType,
    #[serde(default)]
    pub date: Option<Date>,
    #[serde(default)]
    pub image: Option<String>,
    #[serde(default)]
    pub text: Option<String>,
    #[serde(default)]
    pub posted: bool,
}

#[laravel::input]
#[validate(authenticated)]
pub struct UpdatePost {
    #[validate(required, min_length(3), max_length(255))]
    pub title: String,
    #[serde(default)]
    #[transform(lowercase)]
    #[validate(required, min_length(3), max_length(255), alpha_dash, unique(Post::slug, ignore = route("post")))]
    pub slug: String,
    #[validate(required, exists(Category::id))]
    pub category_id: i64,
    #[validate(required, min_length(3))]
    pub description: String,
    #[serde(default, rename = "type")]
    pub post_type: PostType,
    #[serde(default)]
    pub date: Option<Date>,
    #[serde(default)]
    pub image: Option<String>,
    #[serde(default)]
    pub text: Option<String>,
    #[serde(default)]
    pub posted: bool,
}

pub async fn all() -> laravel::Result<Json<Vec<Post>>> {
    let posts = Post::query().order_by(Post::id.asc()).get().await?;

    Ok(Json(posts))
}

pub async fn index() -> laravel::Result<Json<laravel::pagination::Paginator<Post>>> {
    let posts = Post::query().order_by(Post::id.asc()).paginate(10).await?;

    Ok(Json(posts))
}

pub async fn show(post: Post) -> Json<Post> {
    Json(post)
}

pub async fn store(Valid(form): Valid<StorePost>) -> laravel::Result<Created<Post>> {
    let post = create!(Post {
        category_id: form.category_id,
        title: &form.title,
        slug: &form.slug,
        description: &form.description,
        post_type: form.post_type,
        date: form.date,
        image: form.image,
        text: form.text,
        posted: form.posted,
    })
    .await?;

    Ok(Created(post))
}

pub async fn update(
    mut post: Post,
    Valid(form): Valid<UpdatePost>,
) -> laravel::Result<Json<Post>> {
    update!(post {
        category_id: form.category_id,
        title: form.title,
        slug: form.slug,
        description: form.description,
        post_type: form.post_type,
        date: form.date,
        image: form.image,
        text: form.text,
        posted: form.posted,
    })
    .await?;

    Ok(Json(post))
}

pub async fn destroy(post: Post) -> laravel::Result<NoContent> {
    post.delete().await?;

    Ok(NoContent)
}
