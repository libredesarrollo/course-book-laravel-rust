import type { ComponentProps } from 'react';

import { cn } from '../../lib/cn';

export default function Checkbox({ className, ...props }: ComponentProps<'input'>) {
    return (
        <input
            type="checkbox"
            className={cn('size-4 rounded border-zinc-300 accent-zinc-900 disabled:opacity-60', className)}
            {...props}
        />
    );
}
