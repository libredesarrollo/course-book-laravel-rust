use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::ContactGeneral;

#[laravel::input(fills = ContactGeneral)]
#[validate(anyone)]
pub struct GeneralRequest {
    #[validate(required, min_length(2), max_length(255))]
    pub subject: String,
    #[validate(required, min_length(2))]
    pub message: String,
    #[validate(required, one_of("company", "person"))]
    pub r#type: String,
}

pub async fn create() -> laravel::Result<Page> {
    let step = 1.0;

    Ok(inertia::render("Contact/General/Step", props! { step }))
}

pub async fn store(Valid(form): Valid<GeneralRequest>) -> laravel::Result<Redirect> {
    let contact_general = create!(ContactGeneral { ..form }).await?;

    Ok(redirect!(edit, &contact_general))
}

pub async fn edit(mut contact_general: ContactGeneral) -> laravel::Result<Page> {
    contact_general
        .load((
            ContactGeneral::company,
            ContactGeneral::person,
            ContactGeneral::detail,
        ))
        .await?;

    let step = get_step(&contact_general).await?;

    Ok(inertia::render(
        "Contact/General/Step",
        props! { contactGeneral => contact_general, step },
    ))
}

pub async fn update(
    mut contact_general: ContactGeneral,
    Valid(form): Valid<GeneralRequest>,
) -> laravel::Result<Redirect> {
    update!(contact_general { ..form }).await?;

    Ok(redirect!(edit, &contact_general))
}

async fn get_step(contact_general: &ContactGeneral) -> laravel::Result<f64> {
    match contact_general.r#type.as_str() {
        "company" => {
            if !contact_general.company().exists().await? {
                return Ok(2.0);
            }
        }
        "person" => {
            if !contact_general.person().exists().await? {
                return Ok(2.5);
            }
        }
        _ => return Ok(1.0),
    }

    if !contact_general.detail().exists().await? {
        return Ok(3.0);
    }

    Ok(4.0)
}
