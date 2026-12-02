import { router } from '@inertiajs/react';

import type { Category } from '../types';

export default function DeleteCategoryButton({ category }: { category: Category }) {
    function destroy() {
        if (window.confirm(`Delete “${category.title}”?`)) {
            router.delete(`/categories/${category.id}`);
        }
    }

    return (
        <button
            type="button"
            onClick={destroy}
            className="text-sm font-medium text-red-600 transition hover:text-red-700"
        >
            Delete
        </button>
    );
}
