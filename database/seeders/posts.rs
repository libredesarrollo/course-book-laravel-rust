use laravel::db::seeder;
use laravel::model::create;
use laravel::time::ToSpan;

use crate::models::{Category, Post, PostType};

const CATEGORIES: [(&str, &str); 4] = [
    ("Tecnología", "tecnologia"),
    ("Diseño", "diseno"),
    ("Negocio", "negocio"),
    ("Cultura", "cultura"),
];

const POSTS: [(&str, &str); 18] = [
    ("Primeros pasos con Rust", "primeros-pasos-con-rust"),
    ("Patrones de diseño en el frontend", "patrones-de-diseno-en-el-frontend"),
    (
        "Cómo validar formularios sin sufrimiento",
        "validar-formularios-sin-sufrimiento",
    ),
    ("El arte de escribir documentación útil", "escribir-documentacion-util"),
    ("Curso intensivo de SQLite", "curso-intensivo-de-sqlite"),
    (
        "Anuncio: nueva versión de la plataforma",
        "anuncio-nueva-version-de-la-plataforma",
    ),
    (
        "Reseña: una película sobre programadores",
        "resena-pelicula-sobre-programadores",
    ),
    ("Automatiza tus tareas repetitivas", "automatiza-tus-tareas-repetitivas"),
    ("Refactorizar sin miedo", "refactorizar-sin-miedo"),
    ("Introducción a Inertia", "introduccion-a-inertia"),
    ("Diseñar una API que se entienda", "disenar-una-api-que-se-entienda"),
    (
        "Curso: pruebas de integración en Rust",
        "curso-pruebas-de-integracion-en-rust",
    ),
    ("La importancia del código legible", "importancia-del-codigo-legible"),
    ("Anuncio: mantenimiento programado", "anuncio-mantenimiento-programado"),
    ("Cómo organizar un proyecto grande", "como-organizar-un-proyecto-grande"),
    ("Reseña: documental sobre la web", "resena-documental-sobre-la-web"),
    ("Estrategias para revisar código", "estrategias-para-revisar-codigo"),
    ("Del prototipo a producción", "del-prototipo-a-produccion"),
];

#[seeder(without_events)]
pub async fn posts() -> laravel::Result<()> {
    let mut categories = Vec::with_capacity(CATEGORIES.len());

    for (title, slug) in CATEGORIES {
        categories.push(Category::first_or_create(Category::slug.eq(slug), create!(Category { title, .. })).await?);
    }

    let types = [PostType::Post, PostType::Course, PostType::Advert, PostType::Movie];

    for (index, (title, slug)) in POSTS.iter().enumerate() {
        let category = &categories[index % categories.len()];
        let date = laravel::time::today().checked_sub((index as i64).days())?;
        let description = format!("Publicación de prueba sobre «{title}» para validar el blog.");
        let text = format!(
            "<p>{description}</p>\
             <h2>Contenido de ejemplo</h2>\
             <p>Este texto existe solo para probar el renderizado del detalle, la paginación y el scroll infinito del blog.</p>"
        );

        Post::first_or_create(
            Post::slug.eq(*slug),
            create!(Post {
                category,
                title: *title,
                description,
                text,
                date,
                post_type: types[index % types.len()],
                posted: index % 5 != 0,
                ..
            }),
        )
        .await?;
    }

    Ok(())
}
