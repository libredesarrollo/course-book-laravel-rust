use app::models::{Category, User};
use laravel::model::create;
use laravel::testing::prelude::*;

async fn signed_in() -> laravel::Result<User> {
    User::factory().create().await
}

#[laravel::test]
async fn categories_are_listed_by_title(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;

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
        .acting_as(&user)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Categories/Index")
        .has_count("categories.data", 2)
        .equals("categories.data.0.title", "Alpha")
        .equals("categories.data.1.title", "Zeta");

    Ok(())
}

#[laravel::test]
async fn categories_can_be_searched(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;

    create!(Category {
        title: "Hardware",
        slug: "hardware"
    })
    .await?;
    create!(Category {
        title: "Books",
        slug: "books"
    })
    .await?;

    app.get("/categories?search=hard")
        .acting_as(&user)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Categories/Index")
        .has_count("categories.data", 1)
        .equals("categories.data.0.title", "Hardware")
        .equals("filters.search", "hard");

    Ok(())
}

#[laravel::test]
async fn categories_can_be_sorted(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;

    create!(Category {
        title: "Alpha",
        slug: "alpha"
    })
    .await?;
    create!(Category {
        title: "Zeta",
        slug: "zeta"
    })
    .await?;

    app.get("/categories?sort_column=title&sort_direction=desc")
        .acting_as(&user)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Categories/Index")
        .has_count("categories.data", 2)
        .equals("categories.data.0.title", "Zeta")
        .equals("categories.data.1.title", "Alpha");

    Ok(())
}

#[laravel::test]
async fn the_create_page_renders(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;

    app.get("/categories/create")
        .acting_as(&user)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Categories/Create");

    Ok(())
}

#[laravel::test]
async fn categories_can_be_created(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;

    app.post("/categories")
        .form([("title", "Hardware"), ("slug", "Hardware")])
        .acting_as(&user)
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
async fn a_category_requires_a_title(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;

    app.post("/categories")
        .form([("title", ""), ("slug", "hardware")])
        .acting_as(&user)
        .await
        .assert_invalid(&["title"])
        .assert_valid(&["slug"]);

    Ok(())
}

#[laravel::test]
async fn a_category_slug_must_be_unique(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;
    let category = Category::factory().create().await?;

    app.post("/categories")
        .form([("title", "Hardware"), ("slug", &category.slug)])
        .acting_as(&user)
        .await
        .assert_invalid(&["slug"]);

    Ok(())
}

#[laravel::test]
async fn a_category_slug_rejects_spaces_and_symbols(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;

    app.post("/categories")
        .form([("title", "Hardware"), ("slug", "Hardware & Tools")])
        .acting_as(&user)
        .await
        .assert_invalid(&["slug"]);

    Ok(())
}

#[laravel::test]
async fn categories_can_be_updated(app: Application) -> laravel::Result<()> {
    let user = signed_in().await?;
    let category = Category::factory().create().await?;

    app.put(format!("/categories/{}", category.id))
        .form([("title", "Updated"), ("slug", &category.slug)])
        .acting_as(&user)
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
    let user = signed_in().await?;
    let category = Category::factory().create().await?;

    app.delete(format!("/categories/{}", category.id))
        .acting_as(&user)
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
