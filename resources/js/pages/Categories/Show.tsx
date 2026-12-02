import { Head, Link } from '@inertiajs/react';

import DeleteButton from '../../components/DeleteButton';
import { buttonStyles } from '../../components/ui';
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
                <Link href={`/categories/${category.id}/edit`} className={buttonStyles()}>
                    Edit
                </Link>

                <DeleteButton url={`/categories/${category.id}`} message={`Delete “${category.title}”?`} size="md" />
            </div>
        </AppLayout>
    );
}
