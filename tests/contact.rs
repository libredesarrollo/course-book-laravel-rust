use app::models::{ContactCompany, ContactDetail, ContactGeneral, ContactPerson, User};
use laravel::model::create;
use laravel::testing::prelude::*;

async fn signed_in() -> laravel::Result<User> {
    User::factory().admin().create().await
}

#[laravel::test]
async fn contact_general_create_page_renders(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;

    app.get("/contact/contact-general/create")
        .acting_as(&user)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Contact/General/Step")
        .equals("step", 1.0);

    Ok(())
}

#[laravel::test]
async fn contact_general_can_be_created(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;

    app.post("/contact/contact-general")
        .form([
            ("subject", "Hello"),
            ("message", "Need help"),
            ("type", "company"),
        ])
        .acting_as(&user)
        .follow_redirects()
        .await
        .assert_ok()
        .assert_inertia()
        .component("Contact/General/Step")
        .equals("step", 2.0)
        .equals("contactGeneral.subject", "Hello")
        .equals("contactGeneral.type", "company");

    app.assert_database_has(
        "contact_generals",
        json!({ "subject": "Hello", "message": "Need help", "type": "company" }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn contact_company_can_be_created_and_advances_step(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;
    let general = create!(ContactGeneral {
        subject: "Hello",
        message: "Need help",
        r#type: "company",
    })
    .await?;

    app.post("/contact/contact-company")
        .form([
            ("name", "Acme"),
            ("identification", "123"),
            ("email", "acme@example.com"),
            ("extra", "extra info"),
            ("choices", "post"),
            ("contact_general_id", &general.id.to_string()),
        ])
        .acting_as(&user)
        .follow_redirects()
        .await
        .assert_ok()
        .assert_inertia()
        .component("Contact/General/Step")
        .equals("step", 3.0)
        .equals("contactGeneral.company.name", "Acme");

    app.assert_database_has(
        "contact_companies",
        json!({ "name": "Acme", "contact_general_id": general.id }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn contact_detail_completes_flow(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;
    let general = create!(ContactGeneral {
        subject: "Hello",
        message: "Need help",
        r#type: "person",
    })
    .await?;
    create!(ContactPerson {
        name: "Jane",
        surname: "Doe",
        other: "Other info",
        choices: "course",
        contact_general_id: general.id,
    })
    .await?;

    app.post("/contact/contact-detail")
        .form([
            ("extra", "Final details"),
            ("contact_general_id", &general.id.to_string()),
        ])
        .acting_as(&user)
        .follow_redirects()
        .await
        .assert_ok()
        .assert_inertia()
        .component("Contact/General/Step")
        .equals("step", 4.0)
        .equals("contactGeneral.detail.extra", "Final details");

    app.assert_database_has(
        "contact_details",
        json!({ "extra": "Final details", "contact_general_id": general.id }),
    )
    .await;

    Ok(())
}
