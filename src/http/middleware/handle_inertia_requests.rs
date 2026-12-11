use std::collections::BTreeMap;

use laravel::inertia::{self, Props, props};
use laravel::prelude::*;

use crate::models::{Post, ShoppingCart, User};

pub struct HandleInertiaRequests;

impl inertia::Middleware for HandleInertiaRequests {
    async fn share(&self, request: &Request) -> laravel::Result<Props> {
        let user: Option<User> = request.user().await?;
        let cart = shared_cart(request).await?;

        Ok(props! {
            name => laravel::config().app.name.clone(),
            user => user,
            status => request.session().ok().and_then(|session| session.get::<String>("status")),
            cart => cart,
        })
    }

    fn configure(&self, config: inertia::Config) -> inertia::Config {
        config.encrypt_history(true)
    }

    fn error_page(&self) -> Option<&str> {
        Some("Error")
    }
}

async fn shared_cart(request: &Request) -> laravel::Result<BTreeMap<i64, (Post, i64)>> {
    // Un BTreeMap es una estructura de datos de clave-valor (como un diccionario o array asociativo)
    let counts: BTreeMap<i64, i64> = request
        .session()
        .ok() // .ok() convierte ese Result en un Option: si hay sesión devuelve Some(session),
        .and_then(|session| session.get(ShoppingCart::SESSION_KEY)) // Si el paso anterior devolvió Some(session), ejecuta el closure (función anónima)
        .unwrap_or_default(); //• Si todo salió bien, extrae y entrega el BTreeMap con los productos.
        // • Si en cualquiera de los pasos anteriores se obtuvo None (no había sesión, la clave no existía o los datos estaban corruptos), crea y devuelve un BTreeMap nuevo y vacío (que es el valor por defecto del tipo).


    if counts.is_empty() {
        return Ok(BTreeMap::new());
    }

        /*
        El método .into_iter() consume la colección original y transfiere la propiedad (ownership) de cada elemento al iterador.
        En tu código:
        rust
        posts.into_iter()
        Usa el código con precaución.
        hace que cada post dentro del .filter_map(|post| ...) sea el objeto Post real y completo, no una referencia (&Post).

        ¿Por qué es clave en este fragmento?

        Porque más adelante armas la tupla (post.id, (post, *count)) para construir el BTreeMap<i64, (Post, i64)> final:
        • Al usar .into_iter(), mueves cada Post desde el Vec<Post> hacia el nuevo BTreeMap sin tener que clonar textos, descripciones ni ningún campo del post (cero copias extra en memoria).
        • A cambio, la variable original posts deja de existir y ya no se puede volver a usar después de esa línea.

        */

    let posts = Post::query()
        // si .keys() devolviera los valores reales (i64 o String), estaría moviendo los datos fuera del mapa.
        .filter(Post::id.is_in(counts.keys().copied()))
        .get()
        .await?;
        // El método .copied() transforma un iterador de referencias (&i64) en un iterador de valores propios (i64) copiando cada elemento.

        // El método .into_iter() consume la colección original y transfiere la propiedad (ownership) de cada elemento al iterador.
    Ok(posts
        .into_iter() // hace que cada post dentro del .filter_map(|post| ...) sea el objeto Post real y completo, no una referencia (&Post).
        .filter_map(|post| counts.get(&post.id).map(|count| (post.id, (post, *count))))
        // se arma el mapa usando post.id como llave ((post.id, (post, *count))
        .collect())
}
