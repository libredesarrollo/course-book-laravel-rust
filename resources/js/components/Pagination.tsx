import { Link } from '@inertiajs/react';

import { cn } from '../lib/cn';
import type { PaginationLink } from '../types';

interface Props {
    links: PaginationLink[];
}

export default function Pagination({ links }: Props) {
    if (!links || links.length <= 3) {
        return null;
    }

    return (
        <nav aria-label="Pagination" className="flex flex-wrap gap-1">
            {links.map((link, index) =>
                link.url === null ? (
                    <span
                        key={index}
                        className="rounded-md border border-zinc-200 px-3 py-2 text-sm leading-4 text-zinc-400"
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ) : (
                    <Link
                        key={index}
                        href={link.url}
                        preserveScroll
                        className={cn(
                            'rounded-md border px-3 py-2 text-sm leading-4 transition',
                            link.active
                                ? 'border-zinc-900 bg-zinc-900 text-white'
                                : 'border-zinc-200 text-zinc-700 hover:bg-zinc-50',
                        )}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ),
            )}
        </nav>
    );
}
