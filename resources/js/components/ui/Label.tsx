import type { ComponentProps } from 'react';

import { cn } from '../../lib/cn';

export default function Label({ className, ...props }: ComponentProps<'label'>) {
    return <label className={cn('block text-sm font-medium text-zinc-700', className)} {...props} />;
}
