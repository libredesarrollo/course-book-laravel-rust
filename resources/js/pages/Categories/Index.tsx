import { Head, Link } from '@inertiajs/react';

import DeleteButton from '../../components/DeleteButton';
import { buttonStyles } from '../../components/ui';
import AppLayout from '../../layouts/AppLayout';
import type { Category } from '../../types';

interface Props {
    categories: Category[];
}

export default function Index({ categories }: Props) {
    return (
        <AppLayout
            title="Categories"
            action={
                <Link href="/categories/create" className={buttonStyles({ size: 'sm' })}>
                    New category
                </Link>
            }
        >
            <Head title="Categories" />

            {categories.length === 0 ? (
                <p className="rounded-lg border border-dashed border-zinc-300 px-4 py-10 text-center text-sm text-zinc-500">
                    No categories yet.
                </p>
            ) : (
                <ul className="divide-y divide-zinc-200 overflow-hidden rounded-lg border border-zinc-200 bg-white">
                    {categories.map((category) => (
                        <li key={category.id} className="flex items-center justify-between gap-4 px-4 py-3">
                            <div className="min-w-0">
                                <Link
                                    href={`/categories/${category.id}`}
                                    className="font-medium text-zinc-900 hover:underline"
                                >
                                    {category.title}
                                </Link>
                                <p className="truncate text-sm text-zinc-500">/{category.slug}</p>
                            </div>

                            <div className="flex shrink-0 items-center gap-4">
                                <Link
                                    href={`/categories/${category.id}/edit`}
                                    className="text-sm font-medium text-zinc-600 transition hover:text-zinc-900"
                                >
                                    Edit
                                </Link>

                                <DeleteButton
                                    url={`/categories/${category.id}`}
                                    message={`Delete “${category.title}”?`}
                                />
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </AppLayout>
    );
}
