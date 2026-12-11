import { Head, Link } from '@inertiajs/react';

import DeleteButton from '../../components/DeleteButton';
import { buttonStyles } from '../../components/ui';
import AppLayout from '../../layouts/AppLayout';
import type { Post } from '../../types';

interface Props {
    post: Post;
}

export default function Show({ post }: Props) {
    return (
        <AppLayout title={post.title}>
            <Head title={post.title} />

            <dl className="grid gap-6 rounded-lg border border-zinc-200 bg-white p-6 sm:grid-cols-2">
                <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500">Category</dt>
                    <dd className="mt-1 text-sm text-zinc-900">
                        {post.category ? (
                            <Link href={`/categories/${post.category.id}`} className="underline">
                                {post.category.title}
                            </Link>
                        ) : (
                            'No category'
                        )}
                    </dd>
                </div>

                <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500">Slug</dt>
                    <dd className="mt-1 text-sm text-zinc-900">/{post.slug}</dd>
                </div>

                <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500">Status</dt>
                    <dd className="mt-1 text-sm text-zinc-900">{post.posted ? 'Posted' : 'Draft'}</dd>
                </div>

                <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500">Created</dt>
                    <dd className="mt-1 text-sm text-zinc-900">{post.created_at}</dd>
                </div>
            </dl>

            {post.image && (
                <section className="mt-6 rounded-lg border border-zinc-200 bg-white p-6">
                    <h2 className="text-xs font-medium uppercase tracking-wide text-zinc-500">Image</h2>
                    <img
                        src={`/image/post/${post.image}`}
                        alt=""
                        className="mt-3 max-h-72 rounded-md border border-zinc-200 object-contain"
                    />
                </section>
            )}

            <section className="mt-6 rounded-lg border border-zinc-200 bg-white p-6">
                <h2 className="text-xs font-medium uppercase tracking-wide text-zinc-500">Description</h2>
                <p className="mt-2 whitespace-pre-line text-sm text-zinc-900">{post.description}</p>
            </section>

            <div className="mt-6 flex items-center gap-4">
                <Link href={`/posts/${post.id}/edit`} className={buttonStyles()}>
                    Edit
                </Link>

                <DeleteButton url={`/posts/${post.id}`} message={`Delete “${post.title}”?`} size="md" />
            </div>
        </AppLayout>
    );
}
