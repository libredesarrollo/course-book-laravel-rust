use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::Category;

#[laravel::input(fills = Category)]
#[validate(anyone)]
pub struct StoreCategory {
    #[validate(required, max_length(255))]
    pub title: String,
    #[transform(lowercase)]
    #[validate(required, max_length(255), alpha_dash, unique(Category::slug))]
    pub slug: String,
}

#[laravel::input(fills = Category)]
#[validate(anyone)]
pub struct UpdateCategory {
    #[validate(required, max_length(255))]
    pub title: String,
    #[transform(lowercase)]
    #[validate(required, max_length(255), alpha_dash, unique(Category::slug, ignore = route("category")))]
    pub slug: String,
}

// #[laravel::auth::page(home)]
pub async fn index() -> laravel::Result<Page> {
    let categories = Category::query().order_by(Category::title.asc()).get().await?;

    Ok(inertia::render("Categories/Index", props! { categories }))
}

pub async fn create() -> Page {
    inertia::render("Categories/Create", props! {})
}

pub async fn store(Valid(form): Valid<StoreCategory>) -> laravel::Result<Redirect> {
    // `form.slug` ya llega normalizado a minúsculas y validado
    Ok(redirect!(categories::index))
}

// pub async fn store(Valid(form): Valid<StoreCategory>) -> laravel::Result<Redirect> {
// EJ 1
// pub async fn store(request: Request) -> laravel::Result<Redirect> {
//     // let category = create!(Category { ..form }).await?;

//     // EJ 1
//     let nc: NewCategory = request.parse()?;
//     dbg!(&nc);
//     Ok(redirect!(index))
//     // EJ 1

//     // inertia::flash("success", "Category created.")?;

//     // Ok(redirect!(show, &category))
// }

//***** EJEMPLO 1 atributos macro Laravel
// #[derive(Debug)]
// #[laravel::input]
// pub struct NewCategory {
//     pub title: String,
//     pub slug: String,
// }
// pub async fn store(request: Request) -> laravel::Result<Redirect> {
//     let input: NewCategory = request.parse()?;
//     dbg!(&input);

//     Ok(redirect!(index))
// }
//***** EJEMPLO 1 atributos macro Laravel

pub async fn show(category: Category) -> Page {
    inertia::render("Categories/Show", props! { category })
}

pub async fn edit(category: Category) -> Page {
    inertia::render("Categories/Edit", props! { category })
}

pub async fn update(mut category: Category, Valid(form): Valid<UpdateCategory>) -> laravel::Result<Redirect> {

    dbg!(&category);

    update!(category { ..form }).await?;

    inertia::flash("success", "Category updated.")?;

    Ok(redirect!(show, &category))
}

pub async fn destroy(category: Category) -> laravel::Result<Redirect> {
    category.delete().await?;

    inertia::flash("success", "Category deleted.")?;

    Ok(redirect!(index))
}
