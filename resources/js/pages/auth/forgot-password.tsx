import { Head, Link, useForm } from '@inertiajs/react';
import { GuestLayout } from '@/layouts/guest-layout';
import { BrutButton, BrutCard } from '@/components/brut';

export default function ForgotPassword({ status }: { status?: string }) {
    const form = useForm({ email: '' });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post('/forgot-password');
    };

    return (
        <GuestLayout>
            <Head title="Lupa Kata Sandi" />
            <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-12 sm:py-16">
                <div className="mb-6 space-y-1.5 text-center">
                    <h1 className="font-display text-3xl font-bold">Reset kata sandi</h1>
                    <p className="text-sm text-fg-muted">
                        Masukkan email akunmu. Tautan reset akan dikirim lewat mail driver yang aktif.
                    </p>
                </div>

                <BrutCard>
                    {status && (
                        <div className="mb-4 rounded-[4px] border-2 border-[#0A0A0A] bg-accent-green p-3 text-xs font-bold text-[#0A0A0A]">
                            {status}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="forgot-email" className="mb-1.5 block text-sm font-bold">
                                Email
                            </label>
                            <input
                                id="forgot-email"
                                type="email"
                                autoFocus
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

                        <BrutButton type="submit" tone="yellow" isDisabled={form.processing} className="w-full">
                            Kirim Tautan Reset
                        </BrutButton>
                    </form>

                    <p className="mt-5 text-center text-sm text-fg-muted">
                        <Link href="/login" className="font-bold text-fg underline underline-offset-2">
                            Kembali ke halaman masuk
                        </Link>
                    </p>
                </BrutCard>
            </div>
        </GuestLayout>
    );
}
