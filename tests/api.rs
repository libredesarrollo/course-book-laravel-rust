use app::http::guards::hash_token;
use app::models::{Category, PersonalAccessToken, User};
use laravel::model::create;
use laravel::testing::prelude::*;
use serde_json::json;

async fn login(app: &Application) -> laravel::Result<String> {
    let user = User::factory().create().await?;

    let response = app
        .post("/api/login")
        .json(json!({ "email": user.email, "password": "password" }))
        .await;

    response.assert_ok();

    Ok(response.json().as_str().unwrap().to_owned())
}

#[laravel::test]
async fn login_issues_a_hashed_bearer_token(app: Application) -> laravel::Result<()> {
    let token = login(&app).await?;

    assert_eq!(token.len(), 40);
    app.assert_database_has(
        "personal_access_tokens",
        json!({ "name": "myapptoken", "token": hash_token(&token) }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn login_rejects_invalid_credentials_and_missing_fields(app: Application) -> laravel::Result<()> {
    User::factory().create().await?;

    app.post("/api/login")
        .json(json!({ "email": "nobody@example.com", "password": "password" }))
        .await
        .assert_status(401)
        .assert_json(json!("Invalid credentials"));

    app.post("/api/login")
        .json(json!({ "email": "not-an-email" }))
        .await
        .assert_status(422)
        .assert_invalid(&["email", "password"]);

    Ok(())
}

#[laravel::test]
async fn categories_api_supports_crud_and_caching(app: Application) -> laravel::Result<()> {
    let token = login(&app).await?;

    app.get("/api/categories/all")
        .await
        .assert_ok()
        .assert_json(json!([]));

    let response = app
        .post("/api/categories")
        .token(&token)
        .json(json!({ "title": "Books" }))
        .await;

    response.assert_created().assert_json(json!({
        "title": "Books",
        "slug": "books",
    }));

    let id = response.json()["id"].as_i64().unwrap();

    app.get("/api/categories/all")
        .await
        .assert_ok()
        .assert_json_count(1)
        .assert_json_path("0.slug", "books");

    app.get("/api/categories")
        .await
        .assert_ok()
        .assert_json_count_at("data", 1)
        .assert_json_path("data.0.title", "Books");

    app.get(format!("/api/categories/{id}"))
        .await
        .assert_ok()
        .assert_json_path("title", "Books");

    app.put(format!("/api/categories/{id}"))
        .token(&token)
        .json(json!({ "title": "Comics" }))
        .await
        .assert_ok()
        .assert_json(json!({ "title": "Comics", "slug": "comics" }));

    app.get("/api/categories/all")
        .await
        .assert_ok()
        .assert_json_path("0.title", "Comics");

    app.delete(format!("/api/categories/{id}"))
        .token(&token)
        .await
        .assert_no_content();

    app.get("/api/categories/all")
        .await
        .assert_ok()
        .assert_json(json!([]));

    Ok(())
}

#[laravel::test]
async fn categories_api_requires_a_token_for_writes(app: Application) -> laravel::Result<()> {
    create!(Category {
        title: "Music",
        slug: "music"
    })
    .await?;

    app.post("/api/categories")
        .json(json!({ "title": "Films" }))
        .await
        .assert_unauthorized();

    app.delete("/api/categories/1").await.assert_unauthorized();

    Ok(())
}

#[laravel::test]
async fn categories_api_validates_input(app: Application) -> laravel::Result<()> {
    let token = login(&app).await?;

    create!(Category {
        title: "Music",
        slug: "music"
    })
    .await?;

    app.post("/api/categories")
        .token(&token)
        .json(json!({ "title": "Ab" }))
        .await
        .assert_status(422)
        .assert_invalid(&["title"]);

    app.post("/api/categories")
        .token(&token)
        .json(json!({ "title": "Music" }))
        .await
        .assert_status(422)
        .assert_invalid(&["slug"]);

    app.post("/api/categories")
        .token(&token)
        .json(json!({ "title": "!!!ab" }))
        .await
        .assert_status(422)
        .assert_invalid(&["slug"]);

    app.post("/api/categories")
        .token(&token)
        .json(json!({ "title": "Films", "slug": "bad slug!" }))
        .await
        .assert_status(422)
        .assert_invalid(&["slug"]);

    Ok(())
}

#[laravel::test]
async fn updating_a_resource_keeps_its_own_slug(app: Application) -> laravel::Result<()> {
    let token = login(&app).await?;
    let category = create!(Category {
        title: "Music",
        slug: "music"
    })
    .await?;
    let post = create!(app::models::Post {
        category_id: category.id,
        title: "First",
        slug: "first",
        description: "Description",
    })
    .await?;

    app.put(format!("/api/categories/{}", category.id))
        .token(&token)
        .json(json!({ "title": "Music", "slug": "Music" }))
        .await
        .assert_ok()
        .assert_json_path("slug", "music");

    app.put(format!("/api/posts/{}", post.id))
        .token(&token)
        .json(json!({
            "title": "First",
            "slug": "First",
            "category_id": category.id,
            "description": "Description",
        }))
        .await
        .assert_ok()
        .assert_json_path("slug", "first");

    Ok(())
}

#[laravel::test]
async fn posts_api_supports_crud(app: Application) -> laravel::Result<()> {
    let token = login(&app).await?;
    let category = create!(Category {
        title: "News",
        slug: "news"
    })
    .await?;

    let response = app
        .post("/api/posts")
        .token(&token)
        .json(json!({
            "title": "First post",
            "category_id": category.id,
            "description": "A short description",
            "type": "course",
            "posted": true,
        }))
        .await;

    response.assert_created().assert_json(json!({
        "title": "First post",
        "slug": "first-post",
        "type": "course",
        "posted": true,
    }));

    let id = response.json()["id"].as_i64().unwrap();

    app.get("/api/posts/all")
        .await
        .assert_ok()
        .assert_json_count(1);

    app.get("/api/posts")
        .await
        .assert_ok()
        .assert_json_count_at("data", 1);

    app.get(format!("/api/posts/{id}"))
        .await
        .assert_ok()
        .assert_json_path("title", "First post");

    app.put(format!("/api/posts/{id}"))
        .token(&token)
        .json(json!({
            "title": "Updated post",
            "category_id": category.id,
            "description": "Updated description",
        }))
        .await
        .assert_ok()
        .assert_json(json!({ "title": "Updated post", "slug": "updated-post" }));

    app.delete(format!("/api/posts/{id}"))
        .token(&token)
        .await
        .assert_no_content();

    app.get("/api/posts/all")
        .await
        .assert_ok()
        .assert_json(json!([]));

    Ok(())
}

#[laravel::test]
async fn logout_revokes_only_the_given_token(app: Application) -> laravel::Result<()> {
    let token = login(&app).await?;
    let record = PersonalAccessToken::query().first().await?.unwrap();

    app.delete(format!("/api/logout/{}", record.id))
        .token(&token)
        .await
        .assert_no_content();

    app.post("/api/categories")
        .token(&token)
        .json(json!({ "title": "After logout" }))
        .await
        .assert_unauthorized();

    Ok(())
}
