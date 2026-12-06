import { router } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';

type FilterValue = string | number | boolean | null | undefined;
type Filters = Record<string, FilterValue>;

export function useFilters<T extends Filters>(baseUrl: string, initialFilters: T) {
    const [filters, setFilters] = useState<T>(initialFilters);
    const filtersRef = useRef(filters);
    filtersRef.current = filters;

    useEffect(() => {
        setFilters(initialFilters);
    }, [JSON.stringify(initialFilters)]);

    function visit(params: Record<string, FilterValue>) {
        const query: Record<string, string> = {};

        for (const [key, value] of Object.entries(params)) {
            if (value === '' || value === null || value === undefined) {
                continue;
            }

            query[key] = String(value);
        }

        router.get(baseUrl, query, {
            preserveScroll: true,
            preserveState: true,
            replace: true,
        });
    }

    function applyFilters(next?: Partial<T> | string) {
        let params: Record<string, FilterValue> = { ...filtersRef.current };

        if (typeof next === 'string') {
            const column = next;
            const currentColumn = params.sort_column;
            const currentDirection = params.sort_direction;

            if (column === currentColumn) {
                params.sort_direction = currentDirection === 'asc' ? 'desc' : 'asc';
            } else {
                params.sort_column = column;
                params.sort_direction = 'asc';
            }
        } else if (next) {
            params = { ...params, ...next };
        }

        setFilters(params as T);
        visit(params);
    }

    return { filters, setFilters, applyFilters };
}
