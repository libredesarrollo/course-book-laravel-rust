import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import { Button, Field, Input, Select, Textarea } from '../../../components/ui';
import type { ContactGeneral, ContactType } from '../../../types';

interface Props {
    contactGeneral?: ContactGeneral;
}

export default function GeneralForm({ contactGeneral }: Props) {
    const form = useForm({
        subject: contactGeneral?.subject ?? '',
        message: contactGeneral?.message ?? '',
        type: (contactGeneral?.type ?? '') as ContactType | '',
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (contactGeneral) {
            form.put(`/contact/contact-general/${contactGeneral.id}`, {
                preserveScroll: true,
            });
            return;
        }

        form.post('/contact/contact-general', {
            preserveScroll: true,
        });
    }

    return (
        <form onSubmit={submit} className="space-y-5">
            <Field label="Subject" htmlFor="subject" error={form.errors.subject}>
                <Input
                    id="subject"
                    value={form.data.subject}
                    onChange={(event) => form.setData('subject', event.target.value)}
                    autoFocus
                />
            </Field>

            <Field label="Message" htmlFor="message" error={form.errors.message}>
                <Textarea
                    id="message"
                    value={form.data.message}
                    onChange={(event) => form.setData('message', event.target.value)}
                />
            </Field>

            <Field label="Type" htmlFor="type" error={form.errors.type}>
                <Select
                    id="type"
                    value={form.data.type}
                    onChange={(event) => form.setData('type', event.target.value as ContactType | '')}
                >
                    <option value="">Select a type</option>
                    <option value="company">Company</option>
                    <option value="person">Person</option>
                </Select>
            </Field>

            <div className="flex items-center gap-4 pt-2">
                <Button type="submit" disabled={form.processing}>
                    {form.processing ? 'Saving...' : 'Send'}
                </Button>
            </div>
        </form>
    );
}
