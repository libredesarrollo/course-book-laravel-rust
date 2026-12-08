use laravel::model::{BelongsTo, model};
use laravel::time::Timestamp;

use crate::models::ContactGeneral;

#[model]
pub struct ContactDetail {
    pub id: i64,
    pub extra: String,
    pub contact_general_id: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to(foreign_key = "contact_general_id")]
    pub general: BelongsTo<ContactGeneral>,
}
