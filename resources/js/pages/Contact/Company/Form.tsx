import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import { Button, Field, Input, Select, Textarea } from '../../../components/ui';
import type { ContactChoice, ContactCompany } from '../../../types';

interface Props {
    contactGeneralId?: number;
    contactCompany?: ContactCompany | null;
    onBackStep?: (step: number) => void;
}

const choices: { value: ContactChoice; label: string }[] = [
    { value: 'advert', label: 'Advert' },
    { value: 'post', label: 'Post' },
    { value: 'course', label: 'Course' },
    { value: 'movie', label: 'Movie' },
    { value: 'other', label: 'Other' },
];

export default function CompanyForm({ contactGeneralId, contactCompany, onBackStep }: Props) {
    const form = useForm({
        name: contactCompany?.name ?? '',
        identification: contactCompany?.identification ?? '',
        email: contactCompany?.email ?? '',
        extra: contactCompany?.extra ?? '',
        choices: (contactCompany?.choices ?? '') as ContactChoice | '',
        contact_general_id: contactCompany?.contact_general_id ?? contactGeneralId ?? 0,
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (contactCompany) {
            form.put(`/contact/contact-company/${contactCompany.id}`, { preserveScroll: true });
            return;
        }

        form.post('/contact/contact-company', { preserveScroll: true });
    }

    return (
        <form onSubmit={submit} className="space-y-5">
            <Field label="Name" htmlFor="company-name" error={form.errors.name}>
                <Input
                    id="company-name"
                    value={form.data.name}
                    onChange={(event) => form.setData('name', event.target.value)}
                />
            </Field>

            <Field label="Identification" htmlFor="identification" error={form.errors.identification}>
                <Input
                    id="identification"
                    value={form.data.identification}
                    onChange={(event) => form.setData('identification', event.target.value)}
                />
            </Field>

            <Field label="Email" htmlFor="company-email" error={form.errors.email}>
                <Input
                    id="company-email"
                    type="email"
                    value={form.data.email}
                    onChange={(event) => form.setData('email', event.target.value)}
                />
            </Field>

            <Field label="Extra" htmlFor="company-extra" error={form.errors.extra}>
                <Textarea
                    id="company-extra"
                    value={form.data.extra}
                    onChange={(event) => form.setData('extra', event.target.value)}
                />
            </Field>

            <Field label="Choices" htmlFor="company-choices" error={form.errors.choices}>
                <Select
                    id="company-choices"
                    value={form.data.choices}
                    onChange={(event) => form.setData('choices', event.target.value as ContactChoice | '')}
                >
                    <option value="">Select an option</option>
                    {choices.map((choice) => (
                        <option key={choice.value} value={choice.value}>
                            {choice.label}
                        </option>
                    ))}
                </Select>
            </Field>

            <div className="flex items-center gap-4 pt-2">
                <Button type="submit" disabled={form.processing}>
                    {form.processing ? 'Saving...' : 'Send'}
                </Button>
                {onBackStep && (
                    <button
                        type="button"
                        className="text-sm font-medium text-zinc-600 transition hover:text-zinc-900"
                        onClick={() => onBackStep(1)}
                    >
                        Back
                    </button>
                )}
            </div>
        </form>
    );
}
