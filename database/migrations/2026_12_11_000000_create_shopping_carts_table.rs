use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("shopping_carts", |table| {
            table.id();
            table
                .foreign_id("user_id")
                .constrained()
                .cascade_on_delete();
            table
                .foreign_id("post_id")
                .constrained()
                .cascade_on_delete();
            table.integer("count").unsigned();
            table.integer("control").unsigned();
            table.timestamps();

            table.unique(["user_id", "post_id"]);
        })
        .await
}
