import { router } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEvent } from 'react';

import type { Post } from '../types';
import { Button, Input, Label } from './ui';

interface Props {
    post: Pick<Post, 'id' | 'title'>;
    pcount?: number;
    active?: boolean;
}

export default function CartItem({ post, pcount = 1, active = false }: Props) {
    const [count, setCount] = useState(String(pcount));

    function submit(event: FormEvent) {
        event.preventDefault();

        router.post(`/shop/add/${post.id}/${count}`, {}, { preserveScroll: true });
    }

    return (
        <form
            onSubmit={submit}
            className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-white p-3 transition-shadow hover:shadow-md"
        >
            <div className="min-w-0 flex-1">
                <Label
                    htmlFor={`cart-count-${post.id}`}
                    className={active ? 'truncate font-bold text-red-600' : 'truncate'}
                >
                    {post.title.length > 20 ? `${post.title.slice(0, 20)}...` : post.title}
                </Label>

                <Input
                    id={`cart-count-${post.id}`}
                    type="number"
                    min="1"
                    value={count}
                    onChange={(event) => setCount(event.target.value)}
                    className="mt-1 h-9 w-24"
                />
            </div>

            <Button type="submit" size="sm" className="shrink-0">
                Update
            </Button>
        </form>
    );
}
