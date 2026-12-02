import type { ComponentProps } from 'react';

import { cn } from '../../lib/cn';

const styles =
    'w-full min-h-24 resize-y rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200 aria-invalid:border-red-400 aria-invalid:focus:ring-red-100 disabled:opacity-60';

export default function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
    return <textarea className={cn(styles, className)} {...props} />;
}
