use app::models::{User, UserRole};
use laravel::testing::prelude::*;

#[laravel::test]
async fn guests_are_redirected_to_the_login_page(app: Application) {
    app.get("/categories").await.assert_redirect_to("/login");
}

#[laravel::test]
async fn the_login_page_renders(app: Application) {
    app.get("/login")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Auth/Login");
}

#[laravel::test]
async fn users_can_log_in(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/login")
        .form([("email", user.email.as_str()), ("password", "password")])
        .await
        .assert_redirect_to("/dashboard")
        .assert_authenticated_as(&user);

    Ok(())
}

#[laravel::test]
async fn a_wrong_password_does_not_log_in(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/login")
        .form([("email", user.email.as_str()), ("password", "wrong-password")])
        .await
        .assert_invalid(&["email"])
        .assert_guest();

    Ok(())
}

#[laravel::test]
async fn authenticated_users_are_redirected_away_from_the_login_page(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.get("/login")
        .acting_as(&user)
        .await
        .assert_redirect_to("/dashboard");

    Ok(())
}

#[laravel::test]
async fn users_can_log_out(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/logout")
        .acting_as(&user)
        .await
        .assert_redirect_to("/login")
        .assert_guest();

    Ok(())
}

#[laravel::test]
async fn the_register_page_renders(app: Application) {
    app.get("/register")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Auth/Register");
}

#[laravel::test]
async fn users_can_register(app: Application) -> laravel::Result<()> {
    app.post("/register")
        .form([
            ("name", "New User"),
            ("email", "New@Example.com"),
            ("password", "secret123"),
            ("password_confirmation", "secret123"),
        ])
        .await
        .assert_redirect_to("/dashboard")
        .assert_authenticated();

    app.assert_database_has(
        "users",
        json!({ "name": "New User", "email": "new@example.com", "role": "regular" }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn new_users_default_to_the_regular_role(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    assert_eq!(user.role, UserRole::Regular);

    app.assert_database_has("users", json!({ "id": user.id, "role": "regular" }))
        .await;

    Ok(())
}

#[laravel::test]
async fn regular_users_cannot_manage_content(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.get("/categories")
        .acting_as(&user)
        .await
        .assert_forbidden()
        .assert_inertia()
        .component("Error")
        .equals("error.status", 403);

    app.get("/posts").acting_as(&user).await.assert_forbidden();

    Ok(())
}

#[laravel::test]
async fn admins_can_manage_content(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;

    app.get("/categories")
        .acting_as(&admin)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Categories/Index");

    app.get("/posts")
        .acting_as(&admin)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Posts/Index");

    Ok(())
}

#[laravel::test]
async fn registration_requires_a_unique_email(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/register")
        .form([
            ("name", "Other User"),
            ("email", user.email.as_str()),
            ("password", "secret123"),
            ("password_confirmation", "secret123"),
        ])
        .await
        .assert_invalid(&["email"])
        .assert_guest();

    Ok(())
}

#[laravel::test]
async fn registration_requires_matching_passwords(app: Application) {
    app.post("/register")
        .form([
            ("name", "New User"),
            ("email", "new@example.com"),
            ("password", "secret123"),
            ("password_confirmation", "different123"),
        ])
        .await
        .assert_invalid(&["password"])
        .assert_guest();
}

#[laravel::test]
async fn authenticated_users_are_redirected_away_from_the_register_page(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.get("/register")
        .acting_as(&user)
        .await
        .assert_redirect_to("/dashboard");

    Ok(())
}
