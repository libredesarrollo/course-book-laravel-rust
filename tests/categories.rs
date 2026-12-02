use app::models::Category;
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn categories_are_listed_by_title(app: Application) -> laravel::Result<()> {
    create!(Category {
        title: "Zeta",
        slug: "zeta"
    })
    .await?;
    create!(Category {
        title: "Alpha",
        slug: "alpha"
    })
    .await?;

    app.get("/categories")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Categories/Index")
        .has_count("categories", 2)
        .equals("categories.0.title", "Alpha")
        .equals("categories.1.title", "Zeta");

    Ok(())
}

#[laravel::test]
async fn the_create_page_renders(app: Application) {
    app.get("/categories/create")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Categories/Create");
}

#[laravel::test]
async fn categories_can_be_created(app: Application) -> laravel::Result<()> {
    app.post("/categories")
        .form([("title", "Hardware"), ("slug", "Hardware")])
        .follow_redirects()
        .await
        .assert_ok()
        .assert_inertia()
        .component("Categories/Show")
        .equals("category.slug", "hardware")
        .flash("success", "Category created.");

    app.assert_database_has("categories", json!({ "title": "Hardware", "slug": "hardware" }))
        .await;

    Ok(())
}

#[laravel::test]
async fn a_category_requires_a_title(app: Application) {
    app.post("/categories")
        .form([("title", ""), ("slug", "hardware")])
        .await
        .assert_invalid(&["title"])
        .assert_valid(&["slug"]);
}

#[laravel::test]
async fn a_category_slug_must_be_unique(app: Application) -> laravel::Result<()> {
    let category = Category::factory().create().await?;

    app.post("/categories")
        .form([("title", "Hardware"), ("slug", &category.slug)])
        .await
        .assert_invalid(&["slug"]);

    Ok(())
}

#[laravel::test]
async fn a_category_slug_rejects_spaces_and_symbols(app: Application) {
    app.post("/categories")
        .form([("title", "Hardware"), ("slug", "Hardware & Tools")])
        .await
        .assert_invalid(&["slug"]);
}

#[laravel::test]
async fn categories_can_be_updated(app: Application) -> laravel::Result<()> {
    let category = Category::factory().create().await?;

    app.put(format!("/categories/{}", category.id))
        .form([("title", "Updated"), ("slug", &category.slug)])
        .follow_redirects()
        .await
        .assert_ok()
        .assert_inertia()
        .component("Categories/Show")
        .equals("category.title", "Updated")
        .flash("success", "Category updated.");

    let category = Category::find_or_fail(category.id).await?;
    assert_eq!(category.title, "Updated");

    Ok(())
}

#[laravel::test]
async fn categories_can_be_deleted(app: Application) -> laravel::Result<()> {
    let category = Category::factory().create().await?;

    app.delete(format!("/categories/{}", category.id))
        .follow_redirects()
        .await
        .assert_ok()
        .assert_inertia()
        .component("Categories/Index")
        .flash("success", "Category deleted.");

    app.assert_database_missing("categories", json!({ "id": category.id }))
        .await;

    Ok(())
}
