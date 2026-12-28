import { Head, Link, useForm } from '@inertiajs/react';
import { GuestLayout } from '@/layouts/guest-layout';
import { BrutButton, BrutCard } from '@/components/brut';

export default function Login({ status }: { status?: string }) {
    const form = useForm({
        email: '',
        password: '',
        remember: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post('/login', {
            onFinish: () => form.reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Masuk" />
            <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-12 sm:py-16">
                <div className="mb-6 space-y-1.5 text-center">
                    <h1 className="font-display text-3xl font-bold">Masuk ke Kerjain</h1>
                    <p className="text-sm text-fg-muted">Lanjutkan daftar tugas dan pengingatmu.</p>
                </div>

                <BrutCard>
                    {status && (
                        <div className="mb-4 rounded-[4px] border-2 border-[#0A0A0A] bg-accent-green p-3 text-xs font-bold text-[#0A0A0A]">
                            {status}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="login-email" className="mb-1.5 block text-sm font-bold">
                                Email
                            </label>
                            <input
                                id="login-email"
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
                            <div className="mb-1.5 flex items-center justify-between">
                                <label htmlFor="login-password" className="text-sm font-bold">
                                    Kata sandi
                                </label>
                                <Link
                                    href="/forgot-password"
                                    className="text-xs font-bold underline underline-offset-2"
                                >
                                    Lupa kata sandi?
                                </Link>
                            </div>
                            <input
                                id="login-password"
                                type="password"
                                autoComplete="current-password"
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

                        <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
                            <input
                                type="checkbox"
                                checked={form.data.remember}
                                onChange={(e) => form.setData('remember', e.target.checked)}
                                className="h-4 w-4 accent-[#FFD60A]"
                            />
                            Ingat saya di perangkat ini
                        </label>

                        <BrutButton type="submit" tone="yellow" isDisabled={form.processing} className="w-full">
                            {form.processing ? 'Memproses...' : 'Masuk'}
                        </BrutButton>
                    </form>

                    <p className="mt-5 text-center text-sm text-fg-muted">
                        Belum punya akun?{' '}
                        <Link href="/register" className="font-bold text-fg underline underline-offset-2">
                            Daftar sekarang
                        </Link>
                    </p>
                </BrutCard>
            </div>
        </GuestLayout>
    );
}
