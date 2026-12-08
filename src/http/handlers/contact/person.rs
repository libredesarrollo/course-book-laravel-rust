use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::{ContactGeneral, ContactPerson};

#[laravel::input(fills = ContactPerson)]
#[validate(anyone)]
pub struct PersonRequest {
    #[validate(required, min_length(2), max_length(255))]
    pub name: String,
    #[validate(required, min_length(2), max_length(80))]
    pub surname: String,
    #[validate(required, min_length(2), max_length(255))]
    pub other: String,
    #[validate(required, one_of("advert", "post", "course", "movie", "other"))]
    pub choices: String,
    #[validate(required, exists(ContactGeneral::id))]
    pub contact_general_id: i64,
}

pub async fn create() -> Page {
    inertia::render("Contact/Person/Form", props! {})
}

pub async fn store(Valid(form): Valid<PersonRequest>) -> laravel::Result<Redirect> {
    let person = create!(ContactPerson { ..form }).await?;
    let general = ContactGeneral::find_or_fail(person.contact_general_id).await?;

    Ok(redirect!(super::general::edit, &general))
}

pub async fn edit(contact_person: ContactPerson) -> Page {
    inertia::render("Contact/Person/Form", props! { contactPerson => contact_person })
}

pub async fn update(
    mut contact_person: ContactPerson,
    Valid(form): Valid<PersonRequest>,
) -> laravel::Result<Redirect> {
    update!(contact_person { ..form }).await?;
    let general = ContactGeneral::find_or_fail(contact_person.contact_general_id).await?;

    Ok(redirect!(super::general::edit, &general))
}
