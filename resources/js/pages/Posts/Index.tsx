import { Head, Link } from '@inertiajs/react';

import DeleteButton from '../../components/DeleteButton';
import { buttonStyles } from '../../components/ui';
import AppLayout from '../../layouts/AppLayout';
import type { Post } from '../../types';

interface Props {
    posts: Post[];
}

export default function Index({ posts }: Props) {
    return (
        <AppLayout
            title="Posts"
            action={
                <Link href="/posts/create" className={buttonStyles({ size: 'sm' })}>
                    New post
                </Link>
            }
        >
            <Head title="Posts" />

            {posts.length === 0 ? (
                <p className="rounded-lg border border-dashed border-zinc-300 px-4 py-10 text-center text-sm text-zinc-500">
                    No posts yet.
                </p>
            ) : (
                <ul className="divide-y divide-zinc-200 overflow-hidden rounded-lg border border-zinc-200 bg-white">
                    {posts.map((post) => (
                        <li key={post.id} className="flex items-center justify-between gap-4 px-4 py-3">
                            <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                    <Link
                                        href={`/posts/${post.id}`}
                                        className="truncate font-medium text-zinc-900 hover:underline"
                                    >
                                        {post.title}
                                    </Link>

                                    <span
                                        className={
                                            post.posted
                                                ? 'rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700'
                                                : 'rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600'
                                        }
                                    >
                                        {post.posted ? 'Posted' : 'Draft'}
                                    </span>
                                </div>

                                <p className="truncate text-sm text-zinc-500">
                                    {post.category?.title ?? 'No category'} · /{post.slug}
                                </p>
                            </div>

                            <div className="flex shrink-0 items-center gap-4">
                                <Link
                                    href={`/posts/${post.id}/edit`}
                                    className="text-sm font-medium text-zinc-600 transition hover:text-zinc-900"
                                >
                                    Edit
                                </Link>

                                <DeleteButton url={`/posts/${post.id}`} message={`Delete “${post.title}”?`} />
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </AppLayout>
    );
}
