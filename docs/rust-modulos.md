# Módulos en Rust (`mod.rs`) vs Laravel/PHP

Este proyecto usa Rust, y en Rust los archivos **no se cargan automáticamente** por convención de carpetas como ocurre en PHP/Laravel con PSR-4.

## 1) Diferencia principal

### Laravel / PHP
- Usas namespaces y Composer autoload (PSR-4).
- Si el archivo y namespace están bien ubicados, PHP lo encuentra al usar la clase.
- No necesitas registrar manualmente cada archivo en un índice.

Ejemplo mental (Laravel):
- `app/Http/Controllers/Contact/CompanyController.php` -> se autoload por namespace/ruta.

### Rust
- El compilador necesita que declares el árbol de módulos explícitamente.
- Si no declaras un módulo con `mod`, Rust no lo compila/ve aunque el archivo exista.
- La visibilidad también es explícita (`pub mod`).

## 2) Qué son los `mod.rs` en este proyecto

### `src/http/handlers/mod.rs`
Declara los módulos que cuelgan de `src/http/handlers/`:

```rust
pub mod auth;
pub mod categories;
pub mod contact;
pub mod dashboard;
pub mod posts;
pub mod welcome;
```

Esto significa:
- existe `handlers::auth`
- existe `handlers::categories`
- existe `handlers::contact`, etc.

Sin `pub mod contact;`, no podrías usar `crate::http::handlers::contact::...`.

### `src/http/handlers/contact/mod.rs`
Declara los submódulos dentro de `handlers::contact/`:

```rust
pub mod company;
pub mod detail;
pub mod general;
pub mod person;
```

Esto conecta estos archivos:

- `src/http/handlers/contact/company.rs`
- `src/http/handlers/contact/detail.rs`
- `src/http/handlers/contact/general.rs`
- `src/http/handlers/contact/person.rs`

## 3) Equivalencia archivo <-> módulo

| Archivo | Módulo en Rust |
|---|---|
| `src/http/handlers/mod.rs` | `crate::http::handlers` |
| `src/http/handlers/contact/mod.rs` | `crate::http::handlers::contact` |
| `src/http/handlers/contact/general.rs` | `crate::http::handlers::contact::general` |
| `src/http/handlers/categories.rs` | `crate::http::handlers::categories` |

## 4) ¿Para qué sirve `pub`?

- `mod contact;` = declara el módulo (privado por defecto para fuera del padre).
- `pub mod contact;` = declara y lo expone públicamente a otros módulos.

En este proyecto se usa `pub mod` porque otros archivos (por ejemplo `src/routes/web.rs`) necesitan acceder a esos handlers.

## 5) ¿`mod.rs` es obligatorio?

No es la única forma.

Rust también permite este estilo (equivalente):

- `src/http/handlers/contact.rs` (en vez de `contact/mod.rs`)
- y una carpeta `src/http/handlers/contact/` con submódulos

Pero en este proyecto se está usando el estilo `mod.rs`, que es común y fácil de entender cuando una carpeta agrupa varios submódulos.

## 6) Resumen corto

- En Laravel: autoload por convención (PSR-4).
- En Rust: árbol de módulos explícito (`mod` / `pub mod`).
- `mod.rs` funciona como “índice” de una carpeta-módulo.
- Si no declaras el módulo, Rust no lo ve.
