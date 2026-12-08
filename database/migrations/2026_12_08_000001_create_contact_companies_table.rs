use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("contact_companies", |table| {
            table.id();
            table.string("name");
            table.string("identification");
            table.string("email");
            table.string("extra");
            table.string("choices");
            table
                .foreign_id("contact_general_id")
                .constrained()
                .cascade_on_delete();
            table.timestamps();
        })
        .await
}
