import { Head, Link, usePage } from '@inertiajs/react';

import { buttonStyles } from '../components/ui';
import AppLayout from '../layouts/AppLayout';
import type { User } from '../types';

interface Props {
    name: string;
}

export default function Dashboard({ name }: Props) {
    const { props } = usePage<{ user: User | null }>();
    const isAdmin = props.user?.role === 'admin';

    return (
        <AppLayout title="Dashboard">
            <Head title="Dashboard" />

            <div className="space-y-6">
                <p className="text-zinc-600">
                    Welcome back, <span className="font-medium text-zinc-900">{name}</span>.
                </p>

                {isAdmin ? (
                    <section className="rounded-lg border border-zinc-200 bg-white p-6">
                        <h2 className="font-medium text-zinc-900">Administration</h2>
                        <p className="mt-1 text-sm text-zinc-500">
                            Your account has the admin role, so you can manage the content.
                        </p>

                        <div className="mt-4 flex gap-3">
                            <Link href="/categories" className={buttonStyles({ size: 'sm' })}>
                                Manage categories
                            </Link>
                            <Link href="/posts" className={buttonStyles({ variant: 'success', size: 'sm' })}>
                                Manage posts
                            </Link>
                        </div>
                    </section>
                ) : (
                    <section className="rounded-lg border border-amber-200 bg-amber-50 p-6">
                        <h2 className="font-medium text-amber-900">Regular account</h2>
                        <p className="mt-1 text-sm text-amber-800">
                            Managing categories and posts requires the admin role. Ask an administrator to upgrade your
                            account if you need access.
                        </p>
                    </section>
                )}
            </div>
        </AppLayout>
    );
}
