import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import { Button, Field, Input, Select, Textarea } from '../../../components/ui';
import type { ContactChoice, ContactPerson } from '../../../types';

interface Props {
    contactGeneralId?: number;
    contactPerson?: ContactPerson | null;
    onBackStep?: (step: number) => void;
}

const choices: { value: ContactChoice; label: string }[] = [
    { value: 'advert', label: 'Advert' },
    { value: 'post', label: 'Post' },
    { value: 'course', label: 'Course' },
    { value: 'movie', label: 'Movie' },
    { value: 'other', label: 'Other' },
];

export default function PersonForm({ contactGeneralId, contactPerson, onBackStep }: Props) {
    const form = useForm({
        name: contactPerson?.name ?? '',
        surname: contactPerson?.surname ?? '',
        other: contactPerson?.other ?? '',
        choices: (contactPerson?.choices ?? '') as ContactChoice | '',
        contact_general_id: contactPerson?.contact_general_id ?? contactGeneralId ?? 0,
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (contactPerson) {
            form.put(`/contact/contact-person/${contactPerson.id}`, { preserveScroll: true });
            return;
        }

        form.post('/contact/contact-person', { preserveScroll: true });
    }

    return (
        <form onSubmit={submit} className="space-y-5">
            <Field label="Name" htmlFor="person-name" error={form.errors.name}>
                <Input
                    id="person-name"
                    value={form.data.name}
                    onChange={(event) => form.setData('name', event.target.value)}
                />
            </Field>

            <Field label="Surname" htmlFor="surname" error={form.errors.surname}>
                <Input
                    id="surname"
                    value={form.data.surname}
                    onChange={(event) => form.setData('surname', event.target.value)}
                />
            </Field>

            <Field label="Other" htmlFor="person-other" error={form.errors.other}>
                <Textarea
                    id="person-other"
                    value={form.data.other}
                    onChange={(event) => form.setData('other', event.target.value)}
                />
            </Field>

            <Field label="Choices" htmlFor="person-choices" error={form.errors.choices}>
                <Select
                    id="person-choices"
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
