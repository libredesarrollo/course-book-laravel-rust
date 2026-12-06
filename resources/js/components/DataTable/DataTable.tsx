import type { ReactNode } from 'react';

import type { SortDirection } from '../../types';
import DataTableHeader from './DataTableHeader';

interface Props<T> {
    columns: Record<string, string>;
    data: T[];
    sortColumn?: string | null;
    sortDirection?: SortDirection | null;
    onSort: (column: string) => void;
    emptyMessage?: string;
    children: (row: T, index: number) => ReactNode;
}

export default function DataTable<T>({
    columns,
    data,
    sortColumn,
    sortDirection,
    onSort,
    emptyMessage = 'No data found.',
    children,
}: Props<T>) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full">
                <DataTableHeader
                    columns={columns}
                    sortColumn={sortColumn}
                    sortDirection={sortDirection}
                    onSort={onSort}
                />
                <tbody className="divide-y divide-zinc-200">
                    {data.map((row, index) => (
                        <tr key={index} className="transition-colors hover:bg-zinc-50">
                            {children(row, index)}
                        </tr>
                    ))}

                    {data.length === 0 && (
                        <tr>
                            <td
                                colSpan={Object.keys(columns).length + 1}
                                className="px-4 py-8 text-center text-sm text-zinc-500"
                            >
                                {emptyMessage}
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
