use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .alter("posts", |table| {
            table.date("date").nullable();
            table.string("image").length(260).nullable();
            table.text("text").nullable();
            table
                .enumeration("type", ["advert", "post", "course", "movie"])
                .default("post");
        })
        .await
}
