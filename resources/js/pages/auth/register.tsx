import { Head, Link, useForm } from '@inertiajs/react';
import { GuestLayout } from '@/layouts/guest-layout';
import { BrutButton, BrutCard } from '@/components/brut';

export default function Register() {
    const form = useForm({
        email: '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post('/register', {
            onFinish: () => form.reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Daftar Akun" />
            <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-12 sm:py-16">
                <div className="mb-6 space-y-1.5 text-center">
                    <h1 className="font-display text-3xl font-bold">Buat akun baru</h1>
                    <p className="text-sm text-fg-muted">
                        Gratis. Setelah daftar, kamu tinggal mengisi nama panggilan.
                    </p>
                </div>

                <BrutCard>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="register-email" className="mb-1.5 block text-sm font-bold">
                                Email
                            </label>
                            <input
                                id="register-email"
                                type="email"
                                autoComplete="email"
                                autoFocus
                                required
                                placeholder="nama@email.com"
                                value={form.data.email}
                                onChange={(e) => form.setData('email', e.target.value)}
                                className="brut-input"
                            />
                            {form.errors.email && (
                                <p className="mt-1 text-xs font-bold text-red-600 dark:text-accent-pink">
                                    {form.errors.email}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="register-password" className="mb-1.5 block text-sm font-bold">
                                Kata sandi
                            </label>
                            <input
                                id="register-password"
                                type="password"
                                autoComplete="new-password"
                                required
                                value={form.data.password}
                                onChange={(e) => form.setData('password', e.target.value)}
                                className="brut-input"
                            />
                            {form.errors.password && (
                                <p className="mt-1 text-xs font-bold text-red-600 dark:text-accent-pink">
                                    {form.errors.password}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="register-password-confirm" className="mb-1.5 block text-sm font-bold">
                                Ulangi kata sandi
                            </label>
                            <input
                                id="register-password-confirm"
                                type="password"
                                autoComplete="new-password"
                                required
                                value={form.data.password_confirmation}
                                onChange={(e) => form.setData('password_confirmation', e.target.value)}
                                className="brut-input"
                            />
                        </div>

                        <BrutButton type="submit" tone="yellow" isDisabled={form.processing} className="w-full">
                            {form.processing ? 'Mendaftarkan...' : 'Daftar'}
                        </BrutButton>
                    </form>

                    <p className="mt-5 text-center text-sm text-fg-muted">
                        Sudah punya akun?{' '}
                        <Link href="/login" className="font-bold text-fg underline underline-offset-2">
                            Masuk di sini
                        </Link>
                    </p>
                </BrutCard>
            </div>
        </GuestLayout>
    );
}
