import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import { Button, Checkbox, Field, Input } from '../../components/ui';
import AppLayout from '../../layouts/AppLayout';

export default function Login() {
    const { data, setData, submit, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function handleSubmit(event: FormEvent) {
        event.preventDefault();

        submit('post', '/login');
    }

    return (
        <AppLayout title="Sign in">
            <Head title="Sign in" />

            <form onSubmit={handleSubmit} className="max-w-sm space-y-6">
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
                        autoFocus
                    />
                </Field>

                <Field label="Password" error={errors.password} htmlFor="password">
                    <Input
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        value={data.password}
                        onChange={(event) => setData('password', event.target.value)}
                        aria-invalid={Boolean(errors.password)}
                        aria-describedby={errors.password ? 'password-error' : undefined}
                    />
                </Field>

                <label className="flex items-center gap-2 text-sm font-medium text-zinc-700">
                    <Checkbox
                        name="remember"
                        checked={data.remember}
                        onChange={(event) => setData('remember', event.target.checked)}
                    />
                    Remember me
                </label>

                <Button type="submit" disabled={processing} className="w-full">
                    {processing ? 'Signing in…' : 'Sign in'}
                </Button>

                <p className="text-sm text-zinc-500">
                    No account yet?{' '}
                    <Link href="/register" className="font-medium text-zinc-900 underline">
                        Create one
                    </Link>
                </p>
            </form>
        </AppLayout>
    );
}
