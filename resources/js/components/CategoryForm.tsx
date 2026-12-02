import { Link, useForm } from '@inertiajs/react';
import type { FormEvent, ReactNode } from 'react';

import type { Category } from '../types';

interface Props {
    action: string;
    method: 'post' | 'put';
    category?: Category;
    submitLabel: string;
}

export default function CategoryForm({ action, method, category, submitLabel }: Props) {
    const { data, setData, submit, processing, errors } = useForm({
        title: category?.title ?? '',
        slug: category?.slug ?? '',
    });

    function handleSubmit(event: FormEvent) {
        event.preventDefault();

        submit(method, action);
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <Field label="Title" error={errors.title} htmlFor="title">
                <input
                    id="title"
                    name="title"
                    type="text"
                    value={data.title}
                    onChange={(event) => setData('title', event.target.value)}
                    autoFocus
                    className={inputClass}
                />
            </Field>

            <Field
                label="Slug"
                error={errors.slug}
                htmlFor="slug"
                hint="Lowercase letters, numbers, dashes and underscores."
            >
                <input
                    id="slug"
                    name="slug"
                    type="text"
                    value={data.slug}
                    onChange={(event) => setData('slug', event.target.value)}
                    className={inputClass}
                />
            </Field>

            <div className="flex items-center gap-4">
                <button
                    type="submit"
                    disabled={processing}
                    className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:opacity-60"
                >
                    {processing ? 'Saving…' : submitLabel}
                </button>

                <Link href="/categories" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
                    Cancel
                </Link>
            </div>
        </form>
    );
}

const inputClass =
    'w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm shadow-sm outline-none transition focus:border-zinc-500';

function Field({
    label,
    error,
    hint,
    htmlFor,
    children,
}: {
    label: string;
    error?: string;
    hint?: string;
    htmlFor: string;
    children: ReactNode;
}) {
    return (
        <div className="space-y-1.5">
            <label htmlFor={htmlFor} className="block text-sm font-medium text-zinc-700">
                {label}
            </label>

            {children}

            {hint && !error && <p className="text-xs text-zinc-500">{hint}</p>}
            {error && <p className="text-sm text-red-600">{error}</p>}
        </div>
    );
}
