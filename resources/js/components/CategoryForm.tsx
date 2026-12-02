import { Link, useForm } from '@inertiajs/react';
import type { FormEvent, ReactNode } from 'react';

import type { Category } from '../types';
import { Button, Input, Label } from './ui';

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
                <Input
                    id="title"
                    name="title"
                    type="text"
                    value={data.title}
                    onChange={(event) => setData('title', event.target.value)}
                    aria-invalid={Boolean(errors.title)}
                    aria-describedby={errors.title ? 'title-error' : undefined}
                    autoFocus
                />
            </Field>

            <Field
                label="Slug"
                error={errors.slug}
                htmlFor="slug"
                hint="Lowercase letters, numbers, dashes and underscores."
            >
                <Input
                    id="slug"
                    name="slug"
                    type="text"
                    value={data.slug}
                    onChange={(event) => setData('slug', event.target.value)}
                    aria-invalid={Boolean(errors.slug)}
                    aria-describedby={errors.slug ? 'slug-error' : 'slug-hint'}
                />
            </Field>

            <div className="flex items-center gap-4">
                <Button type="submit" disabled={processing}>
                    {processing ? 'Saving…' : submitLabel}
                </Button>

                <Link href="/categories" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
                    Cancel
                </Link>
            </div>
        </form>
    );
}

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
            <Label htmlFor={htmlFor}>{label}</Label>

            {children}

            {hint && !error && (
                <p id={`${htmlFor}-hint`} className="text-xs text-zinc-500">
                    {hint}
                </p>
            )}
            {error && (
                <p id={`${htmlFor}-error`} className="text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}
