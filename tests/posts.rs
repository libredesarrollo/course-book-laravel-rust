use app::models::{Category, Post};
use laravel::testing::prelude::*;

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
