import { router } from '@inertiajs/react';

import type { Category } from '../types';
import { Button } from './ui';
import type { ButtonSize } from './ui';

export default function DeleteCategoryButton({ category, size = 'sm' }: { category: Category; size?: ButtonSize }) {
    function destroy() {
        if (window.confirm(`Delete “${category.title}”?`)) {
            router.delete(`/categories/${category.id}`);
        }
    }

    return (
        <Button type="button" variant="danger" size={size} onClick={destroy}>
            Delete
        </Button>
    );
}
