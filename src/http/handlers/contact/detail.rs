use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::{ContactDetail, ContactGeneral};

#[laravel::input(fills = ContactDetail)]
#[validate(anyone)]
pub struct DetailRequest {
    #[validate(required, min_length(2), max_length(500))]
    pub extra: String,
    #[validate(required, exists(ContactGeneral::id))]
    pub contact_general_id: i64,
}

pub async fn create() -> Page {
    inertia::render("Contact/Detail/Form", props! {})
}

pub async fn store(Valid(form): Valid<DetailRequest>) -> laravel::Result<Redirect> {
    let detail = create!(ContactDetail { ..form }).await?;
    let general = ContactGeneral::find_or_fail(detail.contact_general_id).await?;

    Ok(redirect!(super::general::edit, &general))
}

pub async fn edit(contact_detail: ContactDetail) -> Page {
    inertia::render("Contact/Detail/Form", props! { contactDetail => contact_detail })
}

pub async fn update(
    mut contact_detail: ContactDetail,
    Valid(form): Valid<DetailRequest>,
) -> laravel::Result<Redirect> {
    update!(contact_detail { ..form }).await?;
    let general = ContactGeneral::find_or_fail(contact_detail.contact_general_id).await?;

    Ok(redirect!(super::general::edit, &general))
}
