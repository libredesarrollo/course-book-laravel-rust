# API REST (equivalente a `curso-libro-laravel-inertia-3/api`)

Port de los 3 controladores PHP a Laravel Rust:

| PHP | Rust |
| --- | --- |
| `api/CategoryController.php` | `src/http/handlers/api/categories.rs` |
| `api/PostController.php` | `src/http/handlers/api/posts.rs` |
| `api/UserController.php` | `src/http/handlers/api/users.rs` |

Rutas registradas en `src/routes/api.rs` (todas bajo `/api`, sin sesión ni CSRF):

| Método | URI | Handler | Auth |
| --- | --- | --- | --- |
| `GET` | `/api/version` | closure | pública |
| `POST` | `/api/login` | `users::login` | pública |
| `DELETE` | `/api/logout/{token_id}` | `users::logout` | bearer token |
| `GET` | `/api/categories/all` | `categories::all` | pública (cache 120 min) |
| `GET` | `/api/categories` | `categories::index` | pública (paginación 10) |
| `POST` | `/api/categories` | `categories::store` | bearer token |
| `GET` | `/api/categories/{category}` | `categories::show` | pública |
| `PUT/PATCH` | `/api/categories/{category}` | `categories::update` | bearer token |
| `DELETE` | `/api/categories/{category}` | `categories::destroy` | bearer token |
| `GET` | `/api/posts/all` | `posts::all` | pública |
| `GET` | `/api/posts` | `posts::index` | pública (paginación 10) |
| `POST` | `/api/posts` | `posts::store` | bearer token |
| `GET` | `/api/posts/{post}` | `posts::show` | pública |
| `PUT/PATCH` | `/api/posts/{post}` | `posts::update` | bearer token |
| `DELETE` | `/api/posts/{post}` | `posts::destroy` | bearer token |

## Autenticación con tokens (equivalente a Sanctum)

En PHP se usaba `Auth::attempt` + `$user->createToken('myapptoken')->plainTextToken`.
En Rust se implementó con:

- `database/migrations/2026_12_24_000000_create_personal_access_tokens_table.rs` + `src/models/personal_access_token.rs`: guarda el **hash SHA-256** del token (nunca el token en texto plano), con `user_id`, `name`, `expires_at`, etc.
- `src/http/guards.rs`: `ApiTokens` implementa `RequestGuard`, lee `Authorization: Bearer <token>`, hashea y busca el registro; las rutas se protegen con `Authenticate::via::<ApiTokens>()`.
- `src/http/handlers/api/users.rs`: `login` valida email/password con `hash::check`, genera `laravel::str::random(40)` y devuelve el token plano como JSON string; `logout` borra solo el token indicado del usuario autenticado.

## Diferencias con el PHP

- `destroy` devuelve `204 No Content` sin cuerpo (en PHP devolvía `response()->json(['message' => ...], 204)`, pero un `204` HTTP no puede llevar cuerpo).
- `Category::remember(120)->get()` se traduce a `cache::remember("api:categories:all", 120.minutes(), ...)`; se invalida con `cache::forget` al crear, actualizar o borrar.
- `index` devuelve el paginador nativo de Laravel Rust (`data` + metadatos planos), en vez del wrapper `data/links/meta` de los JSON Resources de PHP.
- `slug` es opcional en el JSON: si se omite o viene vacío, el middleware `src/http/middleware/slug_from_title.rs` (`generate_slug`, aplicado en `src/routes/api.rs`) lo genera desde `title` con `title.slug()` y `request.transform_input(...)` **antes** de la validación — el equivalente a `prepareForValidation()` de `CategoryRequest`/`PostRequest` en PHP.
- Las reglas del `slug` calculado o recibido se validan siempre con atributos oficiales: `#[serde(default)]`, `#[transform(lowercase)]`, `#[validate(required, min_length(3), max_length(255), alpha_dash, unique(...))]` (con `ignore = route("category")` / `route("post")` en update). En `StoreCategory`/`UpdateCategory` se añade `#[fill(skip)]` para que `..form` no intente rellenar `slug` automáticamente y se pase explícitamente en `create!`/`update!`. No hay `invalid!` manual.
- `posted` es `bool` (columna booleana del modelo Rust) en lugar de `"yes"/"not"`; `type` acepta `advert|post|course|movie`.

## Ejemplos

```sh
# Login -> devuelve el token plano
curl -X POST http://127.0.0.1:8000/api/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"admin@example.com","password":"password"}'

# Lectura pública
curl http://127.0.0.1:8000/api/categories/all
curl http://127.0.0.1:8000/api/posts?page=1

# Escritura protegida
curl -X POST http://127.0.0.1:8000/api/categories \
  -H 'Authorization: Bearer <TOKEN>' \
  -H 'Content-Type: application/json' \
  -d '{"title":"Books"}'

# Revocar un token (el id de personal_access_tokens)
curl -X DELETE http://127.0.0.1:8000/api/logout/1 \
  -H 'Authorization: Bearer <TOKEN>'
```

## Pruebas

`tests/api.rs` cubre login/validación/401, CRUD de categorías con caché, CRUD de posts y revocación de tokens.

Antes de usar la API en la app real, ejecuta la migración: `laravel migrate` o `cargo run -- migrate`.
