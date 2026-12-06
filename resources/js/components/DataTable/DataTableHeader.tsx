import type { SortDirection } from '../../types';

interface Props {
    columns: Record<string, string>;
    sortColumn?: string | null;
    sortDirection?: SortDirection | null;
    onSort: (column: string) => void;
}

export default function DataTableHeader({
    columns,
    sortColumn,
    sortDirection,
    onSort,
}: Props) {
    return (
        <thead className="border-b border-zinc-200 bg-zinc-50">
            <tr>
                {Object.entries(columns).map(([key, label]) => (
                    <th
                        key={key}
                        className="cursor-pointer select-none px-4 py-3 text-left text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100"
                        onClick={() => onSort(key)}
                    >
                        <div className="flex items-center gap-2">
                            {label}
                            {key === sortColumn && (
                                <span className="inline-flex text-indigo-600">
                                    {sortDirection === 'asc' ? (
                                        <svg
                                            aria-hidden="true"
                                            className="h-4 w-4"
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M10 3a.75.75 0 01.53.22l4 4a.75.75 0 11-1.06 1.06L10.75 5.56V16a.75.75 0 01-1.5 0V5.56L6.53 8.28a.75.75 0 01-1.06-1.06l4-4A.75.75 0 0110 3z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    ) : (
                                        <svg
                                            aria-hidden="true"
                                            className="h-4 w-4"
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M10 17a.75.75 0 01-.53-.22l-4-4a.75.75 0 111.06-1.06l2.72 2.72V4a.75.75 0 011.5 0v10.44l2.72-2.72a.75.75 0 111.06 1.06l-4 4A.75.75 0 0110 17z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    )}
                                </span>
                            )}
                        </div>
                    </th>
                ))}
                <th className="px-4 py-3 text-left text-sm font-medium text-zinc-600">Actions</th>
            </tr>
        </thead>
    );
}
