import type { ComponentProps } from 'react';

import { cn } from '../../lib/cn';

const styles =
    'w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm shadow-sm outline-none transition focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200 aria-invalid:border-red-400 aria-invalid:focus:ring-red-100 disabled:opacity-60';

export default function Select({ className, ...props }: ComponentProps<'select'>) {
    return <select className={cn(styles, className)} {...props} />;
}
