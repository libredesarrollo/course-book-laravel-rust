import { Head } from '@inertiajs/react';

import CategoryForm from '../../components/CategoryForm';
import AppLayout from '../../layouts/AppLayout';
import type { Category } from '../../types';

interface Props {
    category: Category;
}

export default function Edit({ category }: Props) {
    return (
        <AppLayout title={`Edit ${category.title}`}>
            <Head title={`Edit ${category.title}`} />

            <CategoryForm
                action={`/categories/${category.id}`}
                method="put"
                category={category}
                submitLabel="Save changes"
            />
        </AppLayout>
    );
}
