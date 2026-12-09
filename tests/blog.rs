use app::models::{Category, Post, PostType};
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_blog_lists_posts_with_deferred_data(app: Application) -> laravel::Result<()> {
    let category = Category::factory().create().await?;
    let post = Post::factory().for_(Post::category, &category).create().await?;

    let response = app.get("/blog").await;
    response.assert_ok();
    let page = response.assert_inertia();

    page.component("Blog/Index")
        .missing("posts")
        .deferred("default", &["posts"])
        .has_count("categories", 1);

    page.load_deferred_props()
        .await
        .has_count("posts.data", 1)
        .equals("posts.data.0.slug", &post.slug)
        .equals("posts.data.0.category.title", &category.title);

    Ok(())
}

#[laravel::test]
async fn the_blog_filters_posts_by_search_category_and_type(app: Application) -> laravel::Result<()> {
    let category = Category::factory().create().await?;
    let other_category = Category::factory().create().await?;

    let matching = create!(Post {
        category: &category,
        title: "Excerpt Alpha",
        slug: "excerpt-alpha",
        description: "This post contains the excerpt word."
    })
    .await?;

    create!(Post {
        category: &other_category,
        title: "Other Beta",
        slug: "other-beta",
        description: "Nothing to see here.",
        post_type: PostType::Advert
    })
    .await?;

    let response = app
        .get(format!("/blog?search=excerpt&category_id={}&type=post", category.id))
        .await;
    response.assert_ok();
    let page = response.assert_inertia();

    page.component("Blog/Index")
        .equals("filters.search", "excerpt")
        .equals("filters.category_id", category.id)
        .equals("filters.type", "post");

    page.load_deferred_props()
        .await
        .has_count("posts.data", 1)
        .equals("posts.data.0.id", matching.id);

    Ok(())
}

#[laravel::test]
async fn a_post_can_be_shown_by_its_slug(app: Application) -> laravel::Result<()> {
    let category = Category::factory().create().await?;
    let post = Post::factory().for_(Post::category, &category).create().await?;

    app.get(format!("/blog/{}", post.slug))
        .await
        .assert_ok()
        .assert_inertia()
        .component("Blog/Show")
        .equals("post.slug", &post.slug)
        .equals("post.type", "post")
        .has("post.date")
        .equals("post.category.title", &category.title);

    Ok(())
}

#[laravel::test]
async fn a_missing_post_returns_not_found(app: Application) {
    app.get("/blog/does-not-exist").await.assert_not_found();
}

#[laravel::test]
async fn the_blog_exposes_an_infinite_scroll_feed(app: Application) -> laravel::Result<()> {
    let category = Category::factory().create().await?;

    Post::factory().for_(Post::category, &category).create().await?;
    let newer = Post::factory().for_(Post::category, &category).create().await?;

    app.get("/blog/infinite-scroll/posts")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Blog/InfiniteScroll")
        .has_count("posts.data", 2)
        .equals("posts.data.0.id", newer.id);

    Ok(())
}
