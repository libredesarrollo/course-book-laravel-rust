import { Deferred, Head, Link } from '@inertiajs/react';

import Pagination from '../../components/Pagination';
import { Input, Select, buttonStyles } from '../../components/ui';
import { useFilters } from '../../hooks/useFilters';
import PublicLayout from '../../layouts/PublicLayout';
import type { BlogFilters, Category, Paginator, Post, PostType } from '../../types';

interface Props {
    posts?: Paginator<Post>;
    categories: Category[];
    filters: BlogFilters;
}

const postTypes: PostType[] = ['advert', 'post', 'course', 'movie'];

function displayDate(post: Post) {
    return post.date ?? post.created_at.slice(0, 10);
}

export default function Index({ posts, categories, filters }: Props) {
    const { filters: query, applyFilters } = useFilters('/blog', {
        type: filters.type ?? '',
        category_id: filters.category_id ?? '',
        search: filters.search ?? '',
        from: filters.from ?? '',
        to: filters.to ?? '',
        sort_column: filters.sort_column ?? 'created_at',
        sort_direction: filters.sort_direction ?? 'desc',
    });

    return (
        <PublicLayout>
            <Head title="Blog" />

            <header className="mb-8">
                <h1 className="text-3xl font-semibold tracking-tight">Blog</h1>
                <p className="mt-2 text-zinc-500">Posts, courses, adverts and movies.</p>
            </header>

            <div className="mb-10 grid gap-3 rounded-lg border border-zinc-200 bg-zinc-50 p-4 sm:grid-cols-2 lg:grid-cols-5">
                <Select
                    aria-label="Filter by type"
                    value={query.type || 'all'}
                    onChange={(event) =>
                        applyFilters({ type: event.target.value === 'all' ? '' : (event.target.value as PostType) })
                    }
                >
                    <option value="all">All types</option>
                    {postTypes.map((type) => (
                        <option key={type} value={type}>
                            {type}
                        </option>
                    ))}
                </Select>

                <Select
                    aria-label="Filter by category"
                    value={String(query.category_id ?? 'all')}
                    onChange={(event) =>
                        applyFilters({
                            category_id: event.target.value === 'all' ? '' : Number(event.target.value),
                        })
                    }
                >
                    <option value="all">All categories</option>
                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.title}
                        </option>
                    ))}
                </Select>

                <Input
                    type="search"
                    value={query.search ?? ''}
                    onChange={(event) => applyFilters({ search: event.target.value })}
                    placeholder="Search posts..."
                    aria-label="Search posts"
                />

                <Input
                    type="date"
                    value={query.from ?? ''}
                    onChange={(event) => applyFilters({ from: event.target.value })}
                    aria-label="Published from"
                />

                <Input
                    type="date"
                    value={query.to ?? ''}
                    onChange={(event) => applyFilters({ to: event.target.value })}
                    aria-label="Published to"
                />
            </div>

            <div className="mb-6 flex items-center justify-between gap-4">
                <p className="text-sm text-zinc-500">
                    {posts ? `${posts.total} ${posts.total === 1 ? 'post' : 'posts'}` : 'Loading posts…'}
                </p>

                <Link href="/blog" className="text-sm font-medium text-zinc-600 transition hover:text-zinc-900">
                    Clear filters
                </Link>
            </div>

            <Deferred
                data="posts"
                fallback={
                    <div className="space-y-6" aria-busy="true">
                        {[0, 1, 2].map((item) => (
                            <div
                                key={item}
                                className="h-48 animate-pulse rounded-xl border border-zinc-200 bg-zinc-100"
                            />
                        ))}
                    </div>
                }
            >
                {posts && posts.data.length === 0 && (
                    <p className="rounded-lg border border-dashed border-zinc-300 px-4 py-16 text-center text-sm text-zinc-500">
                        No posts match these filters.
                    </p>
                )}

                {posts && posts.data.length > 0 && (
                    <div className="space-y-8">
                        {posts.data.map((post) => (
                            <article
                                key={post.id}
                                className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm"
                            >
                                {post.image && (
                                    <img
                                        src={`/image/post/${post.image}`}
                                        alt={post.title}
                                        className="h-72 w-full object-cover"
                                    />
                                )}

                                <div className="p-6">
                                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-widest text-zinc-500">
                                        <span>{displayDate(post)}</span>
                                        <span aria-hidden>·</span>
                                        <span className="rounded bg-zinc-100 px-2 py-1 text-zinc-700">{post.type}</span>
                                        {post.category && (
                                            <span className="rounded bg-zinc-900 px-2 py-1 text-white">
                                                {post.category.title}
                                            </span>
                                        )}
                                    </div>

                                    <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                                        <Link href={`/blog/${post.slug}`} className="hover:underline">
                                            {post.title}
                                        </Link>
                                    </h2>

                                    <p className="mt-3 text-zinc-600">{post.description}</p>

                                    <Link
                                        href={`/blog/${post.slug}`}
                                        className={buttonStyles({ size: 'sm', className: 'mt-5' })}
                                    >
                                        Read more
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </Deferred>

            {posts && (
                <div className="mt-8">
                    <Pagination links={posts.links} />
                </div>
            )}
        </PublicLayout>
    );
}
