import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import { Button, Field, Input } from '../../components/ui';
import AppLayout from '../../layouts/AppLayout';

export default function Register() {
    const { data, setData, submit, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    function handleSubmit(event: FormEvent) {
        event.preventDefault();

        submit('post', '/register');
    }

    return (
        <AppLayout title="Create account">
            <Head title="Create account" />

            <form onSubmit={handleSubmit} className="max-w-sm space-y-6">
                <Field label="Name" error={errors.name} htmlFor="name">
                    <Input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={data.name}
                        onChange={(event) => setData('name', event.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        autoFocus
                    />
                </Field>

                <Field label="Email" error={errors.email} htmlFor="email">
                    <Input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="username"
                        value={data.email}
                        onChange={(event) => setData('email', event.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                </Field>

                <Field label="Password" error={errors.password} htmlFor="password" hint="At least 8 characters.">
                    <Input
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="new-password"
                        value={data.password}
                        onChange={(event) => setData('password', event.target.value)}
                        aria-invalid={Boolean(errors.password)}
                        aria-describedby={errors.password ? 'password-error' : 'password-hint'}
                    />
                </Field>

                <Field label="Confirm password" error={errors.password_confirmation} htmlFor="password_confirmation">
                    <Input
                        id="password_confirmation"
                        name="password_confirmation"
                        type="password"
                        autoComplete="new-password"
                        value={data.password_confirmation}
                        onChange={(event) => setData('password_confirmation', event.target.value)}
                        aria-invalid={Boolean(errors.password_confirmation)}
                        aria-describedby={errors.password_confirmation ? 'password_confirmation-error' : undefined}
                    />
                </Field>

                <Button type="submit" disabled={processing} className="w-full">
                    {processing ? 'Creating account…' : 'Create account'}
                </Button>

                <p className="text-sm text-zinc-500">
                    Already have an account?{' '}
                    <Link href="/login" className="font-medium text-zinc-900 underline">
                        Sign in
                    </Link>
                </p>
            </form>
        </AppLayout>
    );
}
