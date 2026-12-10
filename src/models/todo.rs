use laravel::model::model;
use laravel::time::Timestamp;

#[model]
pub struct Todo {
    pub id: i64,
    pub user_id: i64,
    pub name: String,
    #[default]
    pub status: bool,
    pub count: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
