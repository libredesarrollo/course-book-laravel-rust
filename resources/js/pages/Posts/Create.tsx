import { Head, Link } from '@inertiajs/react';

import PostForm from '../../components/PostForm';
import AppLayout from '../../layouts/AppLayout';
import type { Category } from '../../types';

interface Props {
    categories: Category[];
}

export default function Create({ categories }: Props) {
    return (
        <AppLayout title="New post">
            <Head title="New post" />

            {categories.length === 0 ? (
                <div className="rounded-lg border border-dashed border-zinc-300 px-4 py-10 text-center text-sm text-zinc-500">
                    <p>Create a category before writing a post.</p>
                    <Link href="/categories/create" className="mt-2 inline-block font-medium text-zinc-900 underline">
                        New category
                    </Link>
                </div>
            ) : (
                <PostForm action="/posts" method="post" categories={categories} submitLabel="Create post" />
            )}
        </AppLayout>
    );
}
