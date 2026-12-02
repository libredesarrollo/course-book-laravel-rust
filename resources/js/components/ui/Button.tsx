import type { ComponentProps } from 'react';

import { cn } from '../../lib/cn';

export type ButtonVariant = 'primary' | 'success' | 'danger';
export type ButtonSize = 'sm' | 'md';

const base =
    'inline-flex items-center justify-center gap-2 rounded-md font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60';

const variants: Record<ButtonVariant, string> = {
    primary: 'bg-zinc-900 text-white hover:bg-zinc-700 focus-visible:ring-zinc-400',
    success: 'bg-emerald-600 text-white hover:bg-emerald-500 focus-visible:ring-emerald-400',
    danger: 'bg-red-600 text-white hover:bg-red-500 focus-visible:ring-red-400',
};

const sizes: Record<ButtonSize, string> = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
};

interface StylesOptions {
    variant?: ButtonVariant;
    size?: ButtonSize;
    className?: string;
}

/** Button classes for elements that can't be a `<button>`, such as Inertia's `<Link>`. */
export function buttonStyles({ variant = 'primary', size = 'md', className }: StylesOptions = {}): string {
    return cn(base, variants[variant], sizes[size], className);
}

interface Props extends ComponentProps<'button'> {
    variant?: ButtonVariant;
    size?: ButtonSize;
}

export default function Button({ variant = 'primary', size = 'md', className, type = 'button', ...props }: Props) {
    return <button type={type} className={buttonStyles({ variant, size, className })} {...props} />;
}
