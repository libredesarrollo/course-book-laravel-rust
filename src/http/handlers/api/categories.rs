use laravel::cache;
use laravel::http::{Created, Json, NoContent};
use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::time::Timestamp;
use serde::{Deserialize, Serialize};

use crate::models::Category;

const ALL_CACHE_KEY: &str = "api:categories:all";

#[derive(Debug, Serialize, Deserialize)]
pub struct CategoryResource {
    pub id: i64,
    pub title: String,
    pub slug: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl From<Category> for CategoryResource {
    fn from(category: Category) -> Self {
        Self {
            id: category.id,
            title: category.title,
            slug: category.slug,
            created_at: category.created_at,
            updated_at: category.updated_at,
        }
    }
}

#[laravel::input(fills = Category)]
#[validate(authenticated)]
pub struct StoreCategory {
    #[validate(required, min_length(3), max_length(255))]
    pub title: String,
    #[fill(skip)] // para que sea opcional
    // como es obligatorio, se crea en src/http/middleware/slug_from_title.rs
    // #[serde(default)]
    #[transform(lowercase)]
    #[validate(required, min_length(3), max_length(255), alpha_dash, unique(Category::slug))]
    pub slug: String,
}

#[laravel::input(fills = Category)]
#[validate(authenticated)]
pub struct UpdateCategory {
    #[validate(required, min_length(3), max_length(255))]
    pub title: String,
    #[fill(skip)]
    #[serde(default)]
    #[transform(lowercase)]
    #[validate(required, min_length(3), max_length(255), alpha_dash, unique(Category::slug, ignore = route("category")))]
    pub slug: String,
}

pub async fn all() -> laravel::Result<Json<Vec<CategoryResource>>> {
    let categories = cache::remember(ALL_CACHE_KEY, 120.minutes(), async || {
        let rows = Category::query().order_by(Category::id.asc()).get().await?;
        Ok::<_, laravel::Error>(rows.into_iter().map(CategoryResource::from).collect())
    })
    .await?;

    Ok(Json(categories))
}

pub async fn index() -> laravel::Result<Json<laravel::pagination::Paginator<Category>>> {
    let categories = Category::query()
        .order_by(Category::id.asc())
        .paginate(10)
        .await?;

    Ok(Json(categories))
}

pub async fn show(category: Category) -> Json<CategoryResource> {
    Json(category.into())
}

pub async fn store(Valid(form): Valid<StoreCategory>) -> laravel::Result<Created<CategoryResource>> {
    let category = create!(Category {
        title: form.title,
        slug: form.slug,
    })
    .await?;

    cache::forget(ALL_CACHE_KEY).await?;

    Ok(Created(category.into()))
}

pub async fn update(
    mut category: Category,
    Valid(form): Valid<UpdateCategory>,
) -> laravel::Result<Json<CategoryResource>> {
    update!(category {
        title: form.title,
        slug: form.slug,
    })
    .await?;

    cache::forget(ALL_CACHE_KEY).await?;

    Ok(Json(category.into()))
}

pub async fn destroy(category: Category) -> laravel::Result<NoContent> {
    category.delete().await?;

    cache::forget(ALL_CACHE_KEY).await?;

    Ok(NoContent)
}
