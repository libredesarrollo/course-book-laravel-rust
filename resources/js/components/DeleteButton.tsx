import { router } from '@inertiajs/react';

import { Button } from './ui';
import type { ButtonSize } from './ui';

interface Props {
    url: string;
    message: string;
    label?: string;
    size?: ButtonSize;
}

export default function DeleteButton({ url, message, label = 'Delete', size = 'sm' }: Props) {
    function destroy() {
        if (window.confirm(message)) {
            router.delete(url);
        }
    }

    return (
        <Button type="button" variant="danger" size={size} onClick={destroy}>
            {label}
        </Button>
    );
}
