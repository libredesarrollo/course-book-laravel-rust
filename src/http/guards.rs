use laravel::auth::RequestGuard;
use laravel::container::singleton;
use laravel::prelude::*;
use sha2::{Digest, Sha256};

use crate::models::{PersonalAccessToken, User};

#[singleton]
pub struct ApiTokens;

pub fn hash_token(token: &str) -> String {
    hex::encode(Sha256::digest(token.as_bytes()))
}

impl RequestGuard for ApiTokens {
    type User = User;

    async fn user(&self, request: &Request) -> laravel::Result<Option<User>> {
        let Some(token) = request.bearer_token() else {
            return Ok(None);
        };

        let Some(record) = PersonalAccessToken::first_where(
            PersonalAccessToken::token.eq(hash_token(token)),
        )
        .await?
        else {
            return Ok(None);
        };

        if record
            .expires_at
            .is_some_and(|expires_at| expires_at <= laravel::now().into())
        {
            return Ok(None);
        }

        User::find(record.user_id).await
    }
}
