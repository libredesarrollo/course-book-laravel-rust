import { Head, Link } from '@inertiajs/react';

import { DataTable } from '../../components/DataTable';
import DeleteButton from '../../components/DeleteButton';
import Pagination from '../../components/Pagination';
import { Input, buttonStyles } from '../../components/ui';
import { useFilters } from '../../hooks/useFilters';
import AppLayout from '../../layouts/AppLayout';
import type { Category, CategoryFilters, Paginator } from '../../types';

interface Props {
    categories: Paginator<Category>;
    filters: CategoryFilters;
}

const columns = {
    id: 'Id',
    title: 'Title',
};

export default function Index({ categories, filters }: Props) {
    const { filters: query, applyFilters } = useFilters('/categories', {
        search: filters.search ?? '',
        sort_column: filters.sort_column ?? 'title',
        sort_direction: filters.sort_direction ?? 'asc',
    });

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

            <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                    <div className="w-full max-w-xs">
                        <Input
                            type="search"
                            value={query.search ?? ''}
                            onChange={(event) => applyFilters({ search: event.target.value })}
                            placeholder="Search categories..."
                            aria-label="Search categories"
                        />
                    </div>

                    <Link href="/categories" className="text-sm font-medium text-zinc-600 transition hover:text-zinc-900">
                        Clear
                    </Link>
                </div>

                <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white">
                    <DataTable
                        columns={columns}
                        data={categories.data}
                        sortColumn={query.sort_column}
                        sortDirection={query.sort_direction === 'desc' ? 'desc' : 'asc'}
                        onSort={applyFilters}
                        emptyMessage="No categories found."
                    >
                        {(category) => (
                            <>
                                <td className="px-4 py-3 text-sm text-zinc-700">{category.id}</td>
                                <td className="px-4 py-3">
                                    <div className="min-w-0">
                                        <Link
                                            href={`/categories/${category.id}`}
                                            className="font-medium text-zinc-900 hover:underline"
                                        >
                                            {category.title}
                                        </Link>
                                        <p className="truncate text-sm text-zinc-500">/{category.slug}</p>
                                    </div>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center justify-end gap-4">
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
                                </td>
                            </>
                        )}
                    </DataTable>
                </div>

                <Pagination links={categories.links} />
            </div>
        </AppLayout>
    );
}
