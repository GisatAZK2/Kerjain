import { Head, useForm } from '@inertiajs/react';
import { GuestLayout } from '@/layouts/guest-layout';
import { BrutButton, BrutCard } from '@/components/brut';

export default function ResetPassword({ email, token }: { email: string; token: string }) {
    const form = useForm({
        token,
        email: email ?? '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post('/reset-password', {
            onFinish: () => form.reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Atur Ulang Kata Sandi" />
            <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-12 sm:py-16">
                <h1 className="mb-6 text-center font-display text-3xl font-bold">Kata sandi baru</h1>

                <BrutCard>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="reset-email" className="mb-1.5 block text-sm font-bold">
                                Email
                            </label>
                            <input
                                id="reset-email"
                                type="email"
                                required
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
                            <label htmlFor="reset-password" className="mb-1.5 block text-sm font-bold">
                                Kata sandi baru
                            </label>
                            <input
                                id="reset-password"
                                type="password"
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
                            <label htmlFor="reset-password-confirm" className="mb-1.5 block text-sm font-bold">
                                Konfirmasi kata sandi baru
                            </label>
                            <input
                                id="reset-password-confirm"
                                type="password"
                                required
                                value={form.data.password_confirmation}
                                onChange={(e) => form.setData('password_confirmation', e.target.value)}
                                className="brut-input"
                            />
                        </div>

                        <BrutButton type="submit" tone="yellow" isDisabled={form.processing} className="w-full">
                            Simpan Kata Sandi
                        </BrutButton>
                    </form>
                </BrutCard>
            </div>
        </GuestLayout>
    );
}
