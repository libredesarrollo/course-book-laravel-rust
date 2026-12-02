import { Head, Link } from '@inertiajs/react';

import DeleteCategoryButton from '../../components/DeleteCategoryButton';
import AppLayout from '../../layouts/AppLayout';
import type { Category } from '../../types';

interface Props {
    category: Category;
}

export default function Show({ category }: Props) {
    return (
        <AppLayout title={category.title}>
            <Head title={category.title} />

            <dl className="grid gap-6 rounded-lg border border-zinc-200 bg-white p-6 sm:grid-cols-2">
                <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500">Title</dt>
                    <dd className="mt-1 text-sm text-zinc-900">{category.title}</dd>
                </div>

                <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500">Slug</dt>
                    <dd className="mt-1 text-sm text-zinc-900">/{category.slug}</dd>
                </div>

                <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500">Created</dt>
                    <dd className="mt-1 text-sm text-zinc-900">{category.created_at}</dd>
                </div>

                <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500">Updated</dt>
                    <dd className="mt-1 text-sm text-zinc-900">{category.updated_at}</dd>
                </div>
            </dl>

            <div className="mt-6 flex items-center gap-4">
                <Link
                    href={`/categories/${category.id}/edit`}
                    className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700"
                >
                    Edit
                </Link>

                <DeleteCategoryButton category={category} />
            </div>
        </AppLayout>
    );
}
