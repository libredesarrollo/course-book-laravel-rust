use laravel::model::{BelongsTo, model};
use laravel::time::Timestamp;

use crate::models::ContactGeneral;

#[model]
pub struct ContactPerson {
    pub id: i64,
    pub name: String,
    pub surname: String,
    pub choices: String,
    pub other: String,
    pub contact_general_id: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to(foreign_key = "contact_general_id")]
    pub general: BelongsTo<ContactGeneral>,
}
