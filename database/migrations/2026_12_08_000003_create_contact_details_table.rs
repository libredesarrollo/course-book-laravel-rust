use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("contact_details", |table| {
            table.id();
            table.text("extra");
            table
                .foreign_id("contact_general_id")
                .constrained()
                .cascade_on_delete();
            table.timestamps();
        })
        .await
}
