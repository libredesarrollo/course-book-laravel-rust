use laravel::model::{BelongsTo, model};
use laravel::time::Timestamp;

use crate::models::ContactGeneral;

#[model]
pub struct ContactCompany {
    pub id: i64,
    pub name: String,
    pub identification: String,
    pub email: String,
    pub extra: String,
    pub choices: String,
    pub contact_general_id: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to(foreign_key = "contact_general_id")]
    pub general: BelongsTo<ContactGeneral>,
}
