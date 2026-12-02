import { Head } from '@inertiajs/react';

import CategoryForm from '../../components/CategoryForm';
import AppLayout from '../../layouts/AppLayout';

export default function Create() {
    return (
        <AppLayout title="New category">
            <Head title="New category" />

            <CategoryForm action="/categories" method="post" submitLabel="Create category" />
        </AppLayout>
    );
}
