import type { ReactNode } from 'react';

import Label from './Label';

interface Props {
    label: string;
    htmlFor: string;
    error?: string;
    hint?: string;
    children: ReactNode;
}

export default function Field({ label, htmlFor, error, hint, children }: Props) {
    return (
        <div className="space-y-1.5">
            <Label htmlFor={htmlFor}>{label}</Label>

            {children}

            {hint && !error && (
                <p id={`${htmlFor}-hint`} className="text-xs text-zinc-500">
                    {hint}
                </p>
            )}
            {error && (
                <p id={`${htmlFor}-error`} className="text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}
