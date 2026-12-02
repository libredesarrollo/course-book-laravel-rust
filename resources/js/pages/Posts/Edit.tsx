import { Head } from '@inertiajs/react';

import PostForm from '../../components/PostForm';
import AppLayout from '../../layouts/AppLayout';
import type { Category, Post } from '../../types';

interface Props {
    post: Post;
    categories: Category[];
}

export default function Edit({ post, categories }: Props) {
    return (
        <AppLayout title={`Edit ${post.title}`}>
            <Head title={`Edit ${post.title}`} />

            <PostForm
                action={`/posts/${post.id}`}
                method="put"
                categories={categories}
                post={post}
                submitLabel="Save changes"
            />
        </AppLayout>
    );
}
