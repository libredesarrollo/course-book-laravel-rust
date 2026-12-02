import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import { buttonStyles } from '../components/ui';

export default function AppLayout({ title, children }: { title: string; children: ReactNode }) {
    const { success } = usePage().flash;

    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-900">
            <header className="border-b border-zinc-200 bg-white">
                <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-4">
                    <Link href="/categories" className="text-sm font-semibold text-zinc-900">
                        Categories
                    </Link>

                    <Link href="/categories/create" className={buttonStyles({ size: 'sm' })}>
                        New category
                    </Link>
                </div>
            </header>

            <main className="mx-auto max-w-3xl px-6 py-10">
                <h1 className="mb-8 text-2xl font-semibold tracking-tight">{title}</h1>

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
