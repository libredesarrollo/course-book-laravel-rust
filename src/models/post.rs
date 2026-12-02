use laravel::model::{BelongsTo, Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::Category;

#[model]
pub struct Post {
    pub id: i64,
    pub category_id: i64,
    pub title: String,
    pub slug: String,
    pub description: String,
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
        })
    }
}
