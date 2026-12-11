import { usePage } from '@inertiajs/react';

import type { Cart as CartMap } from '../types';
import CartItem from './CartItem';

interface Props {
    myItemId?: number;
}

export default function Cart({ myItemId = 0 }: Props) {
    const { cart } = usePage<{ cart: CartMap }>().props;
    const items = Object.values(cart ?? {});

    if (items.length === 0) {
        return <p className="py-6 text-center text-sm text-zinc-500">Your cart is empty.</p>;
    }

    return (
        <div className="space-y-3">
            {items.map(([post, count]) => (
                <CartItem key={post.id} post={post} pcount={count} active={myItemId === post.id} />
            ))}
        </div>
    );
}
