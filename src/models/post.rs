use laravel::Enum;
use laravel::model::{BelongsTo, Faker, IntoCreate, create, factory, model};
use laravel::time::{Timestamp, civil::Date};
use serde::{Deserialize, Serialize};

use crate::models::Category;

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum PostType {
    Advert,
    #[default]
    Post,
    Course,
    Movie,
}

#[model]
pub struct Post {
    pub id: i64,
    pub category_id: i64,
    pub title: String,
    pub slug: String,
    pub description: String,
    #[column("type")]
    #[serde(rename = "type")]
    #[default]
    pub post_type: PostType,
    pub date: Option<Date>,
    pub image: Option<String>,
    pub text: Option<String>,
    #[default]
    pub posted: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub category: BelongsTo<Category>,
}

#[factory(Post)]
pub struct PostFactory;

impl PostFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Post> {
        create!(Post {
            category: Category::factory(),
            title: fake.sentence(),
            slug: fake.unique().slug(),
            description: fake.paragraph(),
            date: laravel::time::today(),
            text: fake.paragraph(),
        })
    }
}
