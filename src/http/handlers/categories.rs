use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use serde::Serialize;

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

#[laravel::query]
#[derive(Serialize)]
pub struct CategoryIndexQuery {
    pub search: Option<String>,
    pub sort_column: Option<String>,
    pub sort_direction: Option<String>,
}

pub async fn index(Query(query): Query<CategoryIndexQuery>) -> laravel::Result<Page> {
    let mut categories = Category::query();

    if let Some(search) = query.search.as_deref().map(str::trim).filter(|value| !value.is_empty()) {
        categories = categories.filter(
            Category::title.contains(search) | Category::slug.contains(search),
        );
    }

    /*
    ¿Por qué no usar solo as_ref()?
        - as_ref() daría Option<&String>.
        - as_deref() es más cómodo aquí porque da Option<&str>, y el default "asc" también es &str.
        Equivalente más “manual”
        let sort_direction = match query.sort_direction.as_deref() {
            Some(value) => value,
            None => "asc",
        };
    */

    // String (El dueño): Es un texto guardado en memoria dinámica (heap) que puede crecer o modificarse.
    // &str (El préstamo o vista): Es una referencia (un puntero de solo lectura) a un texto que ya existe en algún lado.

    // as_deref es como en C cuando hay dos punteros a la misma posicion de memoria
    // .unwrap_or("asc"): Extrae el texto si existe (Some). Si el campo es None, devuelve el valor por defecto "asc".
    let sort_direction = query.sort_direction.as_deref().unwrap_or("asc");
    let ascending = sort_direction != "desc";
    let sort_column = match query.sort_column.as_deref() {
        Some("id") | Some("slug") | Some("created_at") | Some("title") => {
            query.sort_column.as_deref().unwrap_or("title")
        }
        _ => "title",
    };

    categories = match sort_column {
        "id" if ascending => categories.order_by(Category::id.asc()),
        "id" => categories.order_by(Category::id.desc()),
        "slug" if ascending => categories.order_by(Category::slug.asc()),
        "slug" => categories.order_by(Category::slug.desc()),
        "created_at" if ascending => categories.order_by(Category::created_at.asc()),
        "created_at" => categories.order_by(Category::created_at.desc()),
        "title" if ascending => categories.order_by(Category::title.asc()).order_by(Category::id.asc()),
        _ => categories.order_by(Category::title.desc()).order_by(Category::id.asc()),
    };

    let categories = categories.paginate(15).await?.with_query_string();

    Ok(inertia::render(
        "Categories/Index",
        props! { categories, filters => query },
    ))
}

pub async fn create() -> Page {
    inertia::render("Categories/Create", props! {})
}

pub async fn store(Valid(form): Valid<StoreCategory>) -> laravel::Result<Redirect> {
    let category = create!(Category { ..form }).await?;

    inertia::flash("success", "Category created.")?;

    Ok(redirect!(show, &category))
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
