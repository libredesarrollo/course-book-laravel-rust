use app::models::{Category, Post, User};
use laravel::http::client::Attachment;
use laravel::storage;
use laravel::testing::prelude::*;

async fn signed_in() -> laravel::Result<User> {
    User::factory().admin().create().await
}

#[laravel::test]
async fn posts_belong_to_a_category(app: Application) -> laravel::Result<()> {
    let category = Category::factory().create().await?;

    let post = Post::factory().for_(Post::category, &category).create().await?;

    assert_eq!(post.category_id, category.id);
    assert!(!post.posted);

    app.assert_database_has(
        "posts",
        json!({
            "id": post.id,
            "category_id": category.id,
            "posted": false,
        }),
    )
    .await;

    let posts = category.posts().get().await?;
    assert_eq!(posts.len(), 1);

    Ok(())
}

#[laravel::test]
async fn posts_are_listed_newest_first_with_their_category(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;
    let category = Category::factory().create().await?;

    Post::factory().for_(Post::category, &category).create().await?;
    app.travel(1.hours());
    let newer = Post::factory().for_(Post::category, &category).create().await?;

    app.get("/posts")
        .acting_as(&user)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Posts/Index")
        .has_count("posts", 2)
        .equals("posts.0.id", newer.id)
        .equals("posts.0.category.title", category.title);

    Ok(())
}

#[laravel::test]
async fn the_create_page_lists_categories(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;
    let category = Category::factory().create().await?;

    app.get("/posts/create")
        .acting_as(&user)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Posts/Create")
        .has_count("categories", 1)
        .equals("categories.0.title", category.title);

    Ok(())
}

#[laravel::test]
async fn posts_can_be_created(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;
    let category = Category::factory().create().await?;

    app.post("/posts")
        .form([
            ("title", "Hello World"),
            ("slug", "Hello-World"),
            ("category_id", &category.id.to_string()),
            ("description", "First post body."),
            ("posted", "1"),
        ])
        .acting_as(&user)
        .follow_redirects()
        .await
        .assert_ok()
        .assert_inertia()
        .component("Posts/Show")
        .equals("post.slug", "hello-world")
        .equals("post.posted", true)
        .equals("post.category.title", category.title)
        .flash("success", "Post created.");

    app.assert_database_has(
        "posts",
        json!({
            "title": "Hello World",
            "slug": "hello-world",
            "category_id": category.id,
            "posted": true,
        }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn posts_are_drafts_when_posted_is_omitted(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;
    let category = Category::factory().create().await?;

    app.post("/posts")
        .form([
            ("title", "Draft"),
            ("slug", "draft"),
            ("category_id", &category.id.to_string()),
            ("description", "Not published yet."),
        ])
        .acting_as(&user)
        .await
        .assert_redirect();

    app.assert_database_has("posts", json!({ "slug": "draft", "posted": false }))
        .await;

    Ok(())
}

#[laravel::test]
async fn a_post_requires_a_title_description_and_category(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;

    app.post("/posts")
        .form([
            ("title", ""),
            ("slug", "hello"),
            ("category_id", "0"),
            ("description", ""),
        ])
        .acting_as(&user)
        .await
        .assert_invalid(&["title", "description", "category_id"]);

    Ok(())
}

#[laravel::test]
async fn a_post_slug_must_be_unique(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;
    let post = Post::factory().create().await?;

    app.post("/posts")
        .form([
            ("title", "Another"),
            ("slug", &post.slug),
            ("category_id", &post.category_id.to_string()),
            ("description", "Body."),
        ])
        .acting_as(&user)
        .await
        .assert_invalid(&["slug"]);

    Ok(())
}

#[laravel::test]
async fn posts_can_be_updated(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;
    let post = Post::factory().create().await?;

    app.put(format!("/posts/{}", post.id))
        .form([
            ("title", "Updated"),
            ("slug", &post.slug),
            ("category_id", &post.category_id.to_string()),
            ("description", "Updated body."),
            ("posted", "0"),
        ])
        .acting_as(&user)
        .follow_redirects()
        .await
        .assert_ok()
        .assert_inertia()
        .component("Posts/Show")
        .equals("post.title", "Updated")
        .equals("post.posted", false)
        .flash("success", "Post updated.");

    let post = Post::find_or_fail(post.id).await?;
    assert_eq!(post.title, "Updated");
    assert_eq!(post.description, "Updated body.");

    Ok(())
}

#[laravel::test]
async fn posts_can_be_deleted(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;
    let post = Post::factory().create().await?;

    app.delete(format!("/posts/{}", post.id))
        .acting_as(&user)
        .follow_redirects()
        .await
        .assert_ok()
        .assert_inertia()
        .component("Posts/Index")
        .flash("success", "Post deleted.");

    app.assert_database_missing("posts", json!({ "id": post.id })).await;

    Ok(())
}

#[laravel::test]
async fn a_post_image_can_be_uploaded(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;
    let category = Category::factory().create().await?;
    let disk = storage::fake("uploads")?;

    app.post("/posts")
        .attach("image", Attachment::fake_image("photo.png", 32, 32))
        .form([
            ("title", "With image"),
            ("slug", "with-image"),
            ("category_id", &category.id.to_string()),
            ("description", "Has a photo."),
        ])
        .acting_as(&user)
        .await
        .assert_redirect();

    let post = Post::query()
        .filter(Post::slug.eq("with-image"))
        .first()
        .await?
        .expect("the post was created");
    let image = post.image.expect("the image was saved on the post");

    disk.assert_exists(&format!("post/{image}")).await;

    Ok(())
}

#[laravel::test]
async fn replacing_a_post_image_removes_the_previous_file(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;
    let category = Category::factory().create().await?;
    let disk = storage::fake("uploads")?;

    app.post("/posts")
        .attach("image", Attachment::fake_image("first.png", 32, 32))
        .form([
            ("title", "Photo"),
            ("slug", "photo"),
            ("category_id", &category.id.to_string()),
            ("description", "First photo."),
        ])
        .acting_as(&user)
        .await
        .assert_redirect();

    let post = Post::query()
        .filter(Post::slug.eq("photo"))
        .first()
        .await?
        .expect("the post was created");
    let previous = post.image.clone().expect("the first image was saved");

    app.put(format!("/posts/{}", post.id))
        .attach("image", Attachment::fake_image("second.png", 32, 32))
        .form([
            ("title", "Photo"),
            ("slug", "photo"),
            ("category_id", &category.id.to_string()),
            ("description", "Second photo."),
        ])
        .acting_as(&user)
        .await
        .assert_redirect();

    let post = Post::find_or_fail(post.id).await?;
    let current = post.image.expect("the second image was saved");

    assert_ne!(current, previous);
    disk.assert_missing(&format!("post/{previous}")).await;
    disk.assert_exists(&format!("post/{current}")).await;

    Ok(())
}

#[laravel::test]
async fn a_post_image_must_be_an_allowed_image(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;
    let category = Category::factory().create().await?;

    app.post("/posts")
        .attach("image", Attachment::fake("notes.txt", 1))
        .form([
            ("title", "Not an image"),
            ("slug", "not-an-image"),
            ("category_id", &category.id.to_string()),
            ("description", "Invalid upload."),
        ])
        .acting_as(&user)
        .await
        .assert_invalid(&["image"]);

    Ok(())
}
