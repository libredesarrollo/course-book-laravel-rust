import { Head } from '@inertiajs/react';

import Cart from '../../components/Cart';
import PublicLayout from '../../layouts/PublicLayout';

export default function Index() {
    return (
        <PublicLayout>
            <Head title="Shopping cart" />

            <div className="mx-auto mt-10 max-w-2xl">
                <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
                    <header className="mb-6 flex items-center gap-3 border-b border-zinc-200 pb-4">
                        <div className="rounded-full bg-violet-100 p-2 text-violet-600">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                aria-hidden
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                                />
                            </svg>
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight">Shopping cart</h1>
                    </header>

                    <Cart />
                </section>
            </div>
        </PublicLayout>
    );
}
