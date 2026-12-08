use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::{ContactCompany, ContactGeneral};

#[laravel::input(fills = ContactCompany)]
#[validate(anyone)]
pub struct CompanyRequest {
    #[validate(required, min_length(2), max_length(255))]
    pub name: String,
    #[validate(required, min_length(2), max_length(50))]
    pub identification: String,
    #[validate(required, min_length(2), max_length(80), email)]
    pub email: String,
    #[validate(required, min_length(2), max_length(255))]
    pub extra: String,
    #[validate(required, one_of("advert", "post", "course", "movie", "other"))]
    pub choices: String,
    #[validate(required, exists(ContactGeneral::id))]
    pub contact_general_id: i64,
}

pub async fn create() -> Page {
    inertia::render("Contact/Company/Form", props! {})
}

pub async fn store(Valid(form): Valid<CompanyRequest>) -> laravel::Result<Redirect> {
    let company = create!(ContactCompany { ..form }).await?;
    let general = ContactGeneral::find_or_fail(company.contact_general_id).await?;

    Ok(redirect!(super::general::edit, &general))
}

pub async fn edit(contact_company: ContactCompany) -> Page {
    inertia::render("Contact/Company/Form", props! { contactCompany => contact_company })
}

pub async fn update(
    mut contact_company: ContactCompany,
    Valid(form): Valid<CompanyRequest>,
) -> laravel::Result<Redirect> {
    update!(contact_company { ..form }).await?;
    let general = ContactGeneral::find_or_fail(contact_company.contact_general_id).await?;

    Ok(redirect!(super::general::edit, &general))
}
