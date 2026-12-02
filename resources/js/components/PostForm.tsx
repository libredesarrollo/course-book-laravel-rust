import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import type { Category, Post } from '../types';
import { Button, Checkbox, Field, Input, Select, Textarea } from './ui';

interface Props {
    action: string;
    method: 'post' | 'put';
    categories: Category[];
    post?: Post;
    submitLabel: string;
}

export default function PostForm({ action, method, categories, post, submitLabel }: Props) {
    const { data, setData, submit, processing, errors } = useForm({
        title: post?.title ?? '',
        slug: post?.slug ?? '',
        category_id: post?.category_id ?? categories[0]?.id ?? 0,
        description: post?.description ?? '',
        posted: post?.posted ?? false,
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

            <Field label="Category" error={errors.category_id} htmlFor="category_id">
                <Select
                    id="category_id"
                    name="category_id"
                    value={data.category_id}
                    onChange={(event) => setData('category_id', Number(event.target.value))}
                    aria-invalid={Boolean(errors.category_id)}
                >
                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.title}
                        </option>
                    ))}
                </Select>
            </Field>

            <Field label="Description" error={errors.description} htmlFor="description">
                <Textarea
                    id="description"
                    name="description"
                    rows={6}
                    value={data.description}
                    onChange={(event) => setData('description', event.target.value)}
                    aria-invalid={Boolean(errors.description)}
                />
            </Field>

            <label className="flex items-center gap-2 text-sm font-medium text-zinc-700">
                <Checkbox
                    name="posted"
                    checked={data.posted}
                    onChange={(event) => setData('posted', event.target.checked)}
                />
                Posted
            </label>

            <div className="flex items-center gap-4">
                <Button type="submit" disabled={processing}>
                    {processing ? 'Saving…' : submitLabel}
                </Button>

                <Link href="/posts" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
                    Cancel
                </Link>
            </div>
        </form>
    );
}
