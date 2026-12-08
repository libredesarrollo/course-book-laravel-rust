use laravel::model::{HasOne, model};
use laravel::time::Timestamp;

use crate::models::{ContactCompany, ContactDetail, ContactPerson};

#[model]
pub struct ContactGeneral {
    pub id: i64,
    pub subject: String,
    pub message: String,
    pub r#type: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[has_one]
    pub company: HasOne<Option<ContactCompany>>,
    #[has_one]
    pub person: HasOne<Option<ContactPerson>>,
    #[has_one]
    pub detail: HasOne<Option<ContactDetail>>,
}
