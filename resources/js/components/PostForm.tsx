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
        image: null as File | null,
    });

    function handleSubmit(event: FormEvent) {
        event.preventDefault();

        submit(method, action, { forceFormData: true });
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

            <Field label="Image" error={errors.image} htmlFor="image" hint="JPG, PNG or GIF up to 10 MB.">
                <input
                    id="image"
                    name="image"
                    type="file"
                    accept="image/jpeg,image/png,image/gif"
                    onChange={(event) => setData('image', event.target.files?.[0] ?? null)}
                    aria-invalid={Boolean(errors.image)}
                    aria-describedby={errors.image ? 'image-error' : 'image-hint'}
                    className="block w-full text-sm text-zinc-700 file:mr-3 file:rounded-md file:border-0 file:bg-zinc-900 file:px-3 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-zinc-700"
                />

                {post?.image && (
                    <div className="mt-3 flex items-center gap-3">
                        <img
                            src={`/image/post/${post.image}`}
                            alt=""
                            className="h-16 w-16 rounded-md border border-zinc-200 object-cover"
                        />
                        <span className="text-sm text-zinc-500">Current image</span>
                    </div>
                )}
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
