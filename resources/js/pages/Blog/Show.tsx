import { Head, Link, usePage } from '@inertiajs/react';

import Cart from '../../components/Cart';
import CartItem from '../../components/CartItem';
import { buttonStyles } from '../../components/ui';
import PublicLayout from '../../layouts/PublicLayout';
import type { Cart as CartMap, Post } from '../../types';

interface Props {
    post: Post;
}

export default function Show({ post }: Props) {
    const date = post.date ?? post.created_at.slice(0, 10);

    // usePage().props no lee la sesión directamente. 
    // lee los datos que el servidor en Rust ya extrajo de la sesión y 
    // envió como JSON al cargar o actualizar la página.
    const { cart } = usePage<{ cart: CartMap }>().props;
    const inCart = Boolean(cart?.[post.id]); // { "5": [{ id: 5, ... }, 2] }

    return (
        <PublicLayout>
            <Head title={post.title} />

            <Link href="/blog" className="text-sm font-medium text-zinc-600 transition hover:text-zinc-900">
                ← Back to the blog
            </Link>

            <article className="mt-6 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
                {post.image && (
                    <img
                        src={`/image/post/${post.image}`}
                        alt={post.title}
                        className="mx-auto max-h-[28rem] w-full object-cover"
                    />
                )}

                <div className="p-6 sm:p-10">
                    <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest text-zinc-500">
                        <span>{date}</span>
                        <span aria-hidden>·</span>
                        <span className="rounded bg-zinc-100 px-2 py-1 text-zinc-700">{post.type}</span>
                        {post.category && (
                            <Link
                                href={`/blog?category_id=${post.category.id}`}
                                className="rounded bg-zinc-900 px-2 py-1 text-white transition hover:bg-zinc-700"
                            >
                                {post.category.title}
                            </Link>
                        )}
                        <span
                            className={
                                post.posted
                                    ? 'rounded bg-emerald-100 px-2 py-1 text-emerald-800'
                                    : 'rounded bg-amber-100 px-2 py-1 text-amber-800'
                            }
                        >
                            {post.posted ? 'Posted' : 'Draft'}
                        </span>
                    </div>

                    <h1 className="mt-5 text-center text-4xl font-semibold tracking-tight">{post.title}</h1>

                    {post.text ? (
                        <div
                            className="mt-8 space-y-4 text-lg leading-8 text-zinc-700 [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-zinc-300 [&_blockquote]:pl-4 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-zinc-900 [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-zinc-900 [&_img]:rounded-lg [&_li]:ml-6 [&_li]:list-disc [&_p]:mb-4"
                            dangerouslySetInnerHTML={{ __html: post.text }}
                        />
                    ) : (
                        <p className="mt-8 whitespace-pre-line text-lg leading-8 text-zinc-700">{post.description}</p>
                    )}

                    {post.type === 'advert' && (
                        <div className="mt-10 space-y-5">
                            <section className="ml-auto max-w-sm rounded-xl border border-zinc-200 p-5 shadow-lg">
                                <h2 className="mb-3 text-xl font-semibold">My products</h2>
                                <Cart myItemId={post.id} />
                            </section>

                            {!inCart && (
                                <section className="ml-auto max-w-sm rounded-xl border-l-4 border-violet-500 bg-violet-50 p-4">
                                    <h2 className="mb-3 text-xl font-semibold">Add this item</h2>
                                    <CartItem post={post} />
                                </section>
                            )}
                        </div>
                    )}

                    <div className="mt-10 flex justify-center">
                        <Link href="/blog" className={buttonStyles({ variant: 'success', size: 'sm' })}>
                            More posts
                        </Link>
                    </div>
                </div>
            </article>
        </PublicLayout>
    );
}
