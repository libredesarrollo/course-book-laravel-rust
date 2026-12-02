use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("posts", |table| {
            table.id();
            table.foreign_id("category_id").constrained().cascade_on_delete();
            table.string("title");
            table.string("slug").unique();
            table.text("description");
            table.boolean("posted").default(false);
            table.timestamps();

            table.index(["category_id"]);
        })
        .await
}
