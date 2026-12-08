use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("contact_generals", |table| {
            table.id();
            table.string("subject");
            table.text("message");
            table.string("type");
            table.timestamps();
        })
        .await
}
