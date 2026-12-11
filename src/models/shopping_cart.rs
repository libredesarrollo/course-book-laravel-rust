use laravel::model::{BelongsTo, Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::{Post, User};

#[model]
pub struct ShoppingCart {
    pub id: i64,
    pub user_id: i64,
    pub post_id: i64,
    pub count: i64,
    pub control: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub post: BelongsTo<Post>,
    #[belongs_to]
    pub user: BelongsTo<User>,
}

// define una constante asociada a la estructura ShoppingCart llamada SESSION_KEY con el valor "cart".
impl ShoppingCart {
    pub const SESSION_KEY: &'static str = "cart";
}

#[factory(ShoppingCart)]
pub struct ShoppingCartFactory;

impl ShoppingCartFactory {
    fn definition(_fake: &mut Faker) -> impl IntoCreate<ShoppingCart> {
        create!(ShoppingCart {
            user: User::factory(),
            post: Post::factory(),
            count: 1,
            control: 0,
        })
    }
}
