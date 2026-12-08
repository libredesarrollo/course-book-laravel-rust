import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import { Button, Field, Textarea } from '../../../components/ui';
import type { ContactDetail } from '../../../types';

interface Props {
    contactGeneralId?: number;
    contactDetail?: ContactDetail | null;
    onBackStep?: (step: number) => void;
}

export default function DetailForm({ contactGeneralId, contactDetail, onBackStep }: Props) {
    const form = useForm({
        extra: contactDetail?.extra ?? '',
        contact_general_id: contactDetail?.contact_general_id ?? contactGeneralId ?? 0,
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (contactDetail) {
            form.put(`/contact/contact-detail/${contactDetail.id}`, { preserveScroll: true });
            return;
        }

        form.post('/contact/contact-detail', { preserveScroll: true });
    }

    return (
        <form onSubmit={submit} className="space-y-5">
            <Field label="Extra" htmlFor="extra" error={form.errors.extra}>
                <Textarea
                    id="extra"
                    value={form.data.extra}
                    onChange={(event) => form.setData('extra', event.target.value)}
                />
            </Field>

            <div className="flex items-center gap-4 pt-2">
                <Button type="submit" disabled={form.processing}>
                    {form.processing ? 'Saving...' : 'Send'}
                </Button>
                {onBackStep && (
                    <button
                        type="button"
                        className="text-sm font-medium text-zinc-600 transition hover:text-zinc-900"
                        onClick={() => onBackStep(2)}
                    >
                        Back
                    </button>
                )}
            </div>
        </form>
    );
}
