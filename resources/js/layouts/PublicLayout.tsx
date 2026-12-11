import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import CartCount from '../components/CartCount';
import type { User } from '../types';

export default function PublicLayout({ children }: { children: ReactNode }) {
    const { props, flash } = usePage<{ user: User | null }>();
    const user = props.user;
    const success = flash.success;

    return (
        <div className="min-h-screen bg-white text-zinc-900">
            <header className="border-b border-zinc-200">
                <nav className="mx-auto flex max-w-5xl items-center gap-6 px-6 py-4 text-sm font-medium">
                    <Link href="/" className="text-base font-semibold tracking-tight text-zinc-900">
                        testrust
                    </Link>

                    <Link href="/blog" className="text-zinc-600 transition hover:text-zinc-900">
                        Blog
                    </Link>

                    <Link href="/shop" className="text-zinc-600 transition hover:text-zinc-900">
                        Shop
                    </Link>

                    <Link href="/blog/infinite-scroll/posts" className="text-zinc-600 transition hover:text-zinc-900">
                        Infinite scroll
                    </Link>

                    <Link
                        href={user ? '/dashboard' : '/login'}
                        className="ml-auto text-zinc-600 transition hover:text-zinc-900"
                    >
                        {user ? 'Dashboard' : 'Sign in'}
                    </Link>
                </nav>
            </header>

            <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>

            {typeof success === 'string' && (
                <div className="fixed inset-x-0 top-4 z-50 mx-auto max-w-md px-4">
                    <p
                        role="status"
                        className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 shadow-lg"
                    >
                        {success}
                    </p>
                </div>
            )}

            <CartCount />
        </div>
    );
}
