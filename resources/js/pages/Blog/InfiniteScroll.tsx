import { Head, InfiniteScroll, Link } from '@inertiajs/react';

import PublicLayout from '../../layouts/PublicLayout';
import type { Paginator, Post } from '../../types';

interface Props {
    posts: Paginator<Post>;
}

function displayDate(post: Post) {
    return post.date ?? post.created_at.slice(0, 10);
}

export default function InfiniteScrollPage({ posts }: Props) {
    return (
        <PublicLayout>
            <Head title="Blog · Infinite scroll" />

            <header className="mb-8">
                <h1 className="text-3xl font-semibold tracking-tight">Posts</h1>
                <p className="mt-2 text-zinc-500">Infinite scroll with Inertia v3.</p>
            </header>

            <InfiniteScroll
                data="posts"
                loading={() => (
                    <div className="flex justify-center py-8" aria-label="Loading more posts">
                        <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-zinc-900" />
                    </div>
                )}
            >
                <div className="space-y-6">
                    {posts.data.map((post) => (
                        <article key={post.id} className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
                            <div className="flex items-start justify-between gap-4">
                                <div className="min-w-0">
                                    <h2 className="text-xl font-semibold tracking-tight">
                                        <Link href={`/blog/${post.slug}`} className="hover:underline">
                                            {post.title}
                                        </Link>
                                    </h2>
                                    <p className="mt-1 text-sm text-zinc-500">
                                        {displayDate(post)} · {post.type}
                                    </p>
                                </div>

                                <span
                                    className={
                                        post.posted
                                            ? 'shrink-0 rounded bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-800'
                                            : 'shrink-0 rounded bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-700'
                                    }
                                >
                                    {post.posted ? 'Posted' : 'Draft'}
                                </span>
                            </div>

                            <p className="mt-3 text-zinc-600">{post.description}</p>

                            {post.image && (
                                <div className="mt-4 overflow-hidden rounded-lg">
                                    <img
                                        src={`/image/post/${post.image}`}
                                        alt={post.title}
                                        className="h-48 w-full object-cover"
                                    />
                                </div>
                            )}

                            {post.category && (
                                <div className="mt-4">
                                    <span className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-800">
                                        {post.category.title}
                                    </span>
                                </div>
                            )}
                        </article>
                    ))}
                </div>
            </InfiniteScroll>
        </PublicLayout>
    );
}
