use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("contact_people", |table| {
            table.id();
            table.string("name");
            table.string("surname");
            table.string("choices");
            table.string("other").nullable();
            table
                .foreign_id("contact_general_id")
                .constrained()
                .cascade_on_delete();
            table.timestamps();
        })
        .await
}
