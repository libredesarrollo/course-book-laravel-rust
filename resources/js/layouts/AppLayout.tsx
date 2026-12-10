import { Link, router, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import { cn } from '../lib/cn';
import type { User } from '../types';

const adminLinks = [
    { href: '/categories', label: 'Categories' },
    { href: '/posts', label: 'Posts' },
    { href: '/contact/contact-general/create', label: 'Contact' },
];

const userLinks = [{ href: '/todo', label: 'Todos' }];

export default function AppLayout({
    title,
    action,
    children,
}: {
    title: string;
    action?: ReactNode;
    children: ReactNode;
}) {
    const { url, flash, props } = usePage<{ user: User | null }>();
    const user = props.user;
    const links = user ? [...(user.role === 'admin' ? adminLinks : []), ...userLinks] : [];
    const success = flash.success;

    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-900">
            <header className="border-b border-zinc-200 bg-white">
                <nav className="mx-auto flex max-w-3xl items-center gap-6 px-6 py-4 text-sm font-medium">
                    <Link href={user ? '/dashboard' : '/login'} className="font-semibold text-zinc-900">
                        testrust
                    </Link>

                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                'transition',
                                url.startsWith(link.href) ? 'text-zinc-900' : 'text-zinc-500 hover:text-zinc-900',
                            )}
                        >
                            {link.label}
                        </Link>
                    ))}

                    {user && (
                        <div className="ml-auto flex items-center gap-4">
                            <span className="text-zinc-500">{user.name}</span>

                            <button
                                type="button"
                                onClick={() => router.post('/logout')}
                                className="text-zinc-500 transition hover:text-zinc-900"
                            >
                                Log out
                            </button>
                        </div>
                    )}
                </nav>
            </header>

            <main className="mx-auto max-w-3xl px-6 py-10">
                <div className="mb-8 flex items-center justify-between gap-4">
                    <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
                    {action}
                </div>

                {typeof success === 'string' && (
                    <p
                        role="status"
                        className="mb-6 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
                    >
                        {success}
                    </p>
                )}

                {children}
            </main>
        </div>
    );
}
