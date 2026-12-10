use std::time::{SystemTime, UNIX_EPOCH};

use laravel::auth::Authenticated;
use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::{Todo, User};

#[laravel::input]
#[validate(anyone)]
pub struct StoreTodo {
    #[validate(required, max_length(255))]
    pub name: String,
}

#[laravel::input]
#[validate(anyone)]
pub struct UpdateTodo {
    #[validate(required, max_length(255))]
    pub name: String,
}

#[laravel::input]
#[validate(anyone)]
pub struct StatusTodo {
    #[validate(required)]
    pub status: String,
}

#[laravel::input]
#[validate(anyone)]
pub struct OrderTodos {
    pub ids: Vec<i64>,
}

pub async fn index(user: Authenticated<User>) -> laravel::Result<Page> {
    let todos = Todo::query()
        .filter(Todo::user_id.eq(user.id))
        .order_by(Todo::count.asc())
        .get()
        .await?;

    Ok(inertia::render("Todo/Index", props! { todos }))
}

pub async fn store(user: Authenticated<User>, Valid(form): Valid<StoreTodo>) -> laravel::Result<Redirect> {
    let count = Todo::query()
        .filter(Todo::user_id.eq(user.id))
        .count()
        .await? as i64;

    create!(Todo {
        user_id: user.id,
        name: &form.name,
        count,
    })
    .await?;

    Ok(redirect!(index))
}

pub async fn update(
    user: Authenticated<User>,
    mut todo: Todo,
    Valid(form): Valid<UpdateTodo>,
) -> laravel::Result<Redirect> {
    ensure_owner(&user, &todo)?;

    update!(todo { name: form.name }).await?;

    Ok(redirect!(index))
}

pub async fn destroy(user: Authenticated<User>, todo: Todo) -> laravel::Result<Redirect> {
    ensure_owner(&user, &todo)?;

    todo.delete().await?;

    Ok(redirect!(index))
}

pub async fn destroy_all(user: Authenticated<User>) -> laravel::Result<Redirect> {
    Todo::query()
        .filter(Todo::user_id.eq(user.id))
        .delete()
        .await?;

    Ok(redirect!(index))
}

pub async fn status(
    user: Authenticated<User>,
    mut todo: Todo,
    Valid(form): Valid<StatusTodo>,
) -> laravel::Result<Redirect> {
    ensure_owner(&user, &todo)?;

    tokio::time::sleep(std::time::Duration::from_secs(2)).await;

    if random_fails() {
        laravel::validation::invalid!(status => "Random error occurred - optimistic update will rollback");
    }

    let status = form.status == "1";
    update!(todo { status }).await?;

    Ok(redirect!(index))
}

pub async fn order(user: Authenticated<User>, Valid(form): Valid<OrderTodos>) -> laravel::Result<Redirect> {
    for (count, id) in form.ids.iter().enumerate() {
        if let Some(mut todo) = Todo::query()
            .filter(Todo::user_id.eq(user.id))
            .filter(Todo::id.eq(*id))
            .first()
            .await?
        {
            let new_count = count as i64;
            update!(todo { count: new_count }).await?;
        }
    }

    Ok(redirect!(index))
}

fn ensure_owner(user: &Authenticated<User>, todo: &Todo) -> laravel::Result<()> {
    if todo.user_id != user.id {
        laravel::abort!(404);
    }

    Ok(())
}

fn random_fails() -> bool {
    let nanos = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap_or_default()
        .subsec_nanos();

    nanos % 10 < 7
}
