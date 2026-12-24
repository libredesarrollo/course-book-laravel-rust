use laravel::auth::Authenticated;
use laravel::hash::{self, Password};
use laravel::http::{Json, NoContent};
use laravel::model::create;
use laravel::prelude::*;
use serde_json::json;

use crate::http::guards::hash_token;
use crate::models::{PersonalAccessToken, User};

#[laravel::input]
#[validate(anyone)]
pub struct Login {
    #[transform(lowercase)]
    #[validate(required, email)]
    pub email: String,
    #[validate(required)]
    pub password: Password,
}

pub async fn login(Valid(form): Valid<Login>) -> laravel::Result<Response> {
    let Some(user) = User::first_where(User::email.eq(&form.email)).await? else {
        return Ok(unauthorized());
    };

    if !hash::check(&form.password, &user.password).await {
        return Ok(unauthorized());
    }

    let plain = laravel::str::random(40);

    create!(PersonalAccessToken {
        user_id: user.id,
        name: "myapptoken",
        token: hash_token(&plain),
    })
    .await?;

    Ok(Json(json!(plain)).into_response())
}

pub async fn logout(
    Authenticated(user): Authenticated<User>,
    Params(token_id): Params<i64>,
) -> laravel::Result<NoContent> {
    PersonalAccessToken::query()
        .filter(PersonalAccessToken::user_id.eq(user.id))
        .filter(PersonalAccessToken::id.eq(token_id))
        .delete()
        .await?;

    Ok(NoContent)
}

fn unauthorized() -> Response {
    (StatusCode::UNAUTHORIZED, Json(json!("Invalid credentials"))).into_response()
}
