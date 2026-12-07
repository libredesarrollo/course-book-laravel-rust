import { Head, Link } from '@inertiajs/react';

import { buttonStyles } from '../components/ui';

interface Props {
    error: {
        status: number;
        message: string;
    };
}

export default function Error({ error }: Props) {
    const forbidden = error.status === 403;

    return (
        <>
            <Head title={`${error.status}`} />

            <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-6 text-zinc-900">
                <main className="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-8 text-center shadow-sm">
                    <p className="text-sm font-medium tracking-widest text-zinc-400">{error.status}</p>

                    <h1 className="mt-2 text-xl font-semibold">
                        {forbidden ? 'Admin role required' : 'Something went wrong'}
                    </h1>

                    <p className="mt-3 text-sm text-zinc-600">
                        {forbidden
                            ? 'This area is only available to administrators. Your account has the regular role, so it cannot manage categories or posts.'
                            : error.message}
                    </p>

                    {forbidden && (
                        <p className="mt-2 text-sm text-zinc-500">
                            Ask an administrator to upgrade your account if you need access.
                        </p>
                    )}

                    <div className="mt-6 flex justify-center gap-3">
                        <Link href="/dashboard" className={buttonStyles({ size: 'sm' })}>
                            Go to dashboard
                        </Link>
                        <Link href="/" className={buttonStyles({ variant: 'success', size: 'sm' })}>
                            Home
                        </Link>
                    </div>
                </main>
            </div>
        </>
    );
}
