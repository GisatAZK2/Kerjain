import { Head, router, useForm } from '@inertiajs/react';
import { Trash2 } from 'lucide-react';
import { AppLayout } from '@/layouts/app-layout';
import { BrutButton, BrutCard } from '@/components/brut';
import { SettingsTabs } from '@/components/settings/SettingsTabs';
import { COMMON_TIMEZONES } from '@/lib/date';

interface ProfileProps {
    profile: {
        name: string;
        email: string;
        timezone: string;
    };
}

export default function SettingsProfile({ profile }: ProfileProps) {
    const form = useForm({
        name: profile.name,
        timezone: profile.timezone,
    });

    const deleteForm = useForm({
        password: '',
    });

    const timezoneOptions = COMMON_TIMEZONES.some((tz) => tz.value === form.data.timezone)
        ? COMMON_TIMEZONES
        : [{ value: form.data.timezone, label: form.data.timezone }, ...COMMON_TIMEZONES];

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        form.patch('/settings/profile', { preserveScroll: true });
    };

    const handleDeleteAccount = (e: React.FormEvent) => {
        e.preventDefault();
        deleteForm.delete('/settings/profile', {
            preserveScroll: true,
        });
    };

    return (
        <AppLayout>
            <Head title="Pengaturan Profil" />

            <h1 className="mb-5 font-display text-3xl font-bold tracking-tight">Pengaturan</h1>
            <SettingsTabs />

            <div className="space-y-6">
                <BrutCard>
                    <h2 className="mb-4 font-display text-xl font-bold">Profil & Zona Waktu</h2>
                    <form onSubmit={handleSave} className="space-y-4 max-w-md">
                        <div>
                            <label htmlFor="profile-email" className="mb-1.5 block text-sm font-bold">
                                Email
                            </label>
                            <input
                                id="profile-email"
                                type="email"
                                value={profile.email}
                                disabled
                                className="brut-input opacity-70 cursor-not-allowed"
                            />
                        </div>

                        <div>
                            <label htmlFor="profile-name" className="mb-1.5 block text-sm font-bold">
                                Nama panggilan
                            </label>
                            <input
                                id="profile-name"
                                type="text"
                                minLength={2}
                                maxLength={40}
                                value={form.data.name}
                                onChange={(e) => form.setData('name', e.target.value)}
                                className="brut-input"
                            />
                            {form.errors.name && (
                                <p className="mt-1 text-xs font-bold text-red-600 dark:text-accent-pink">
                                    {form.errors.name}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="profile-tz" className="mb-1.5 block text-sm font-bold">
                                Zona waktu
                            </label>
                            <select
                                id="profile-tz"
                                value={form.data.timezone}
                                onChange={(e) => form.setData('timezone', e.target.value)}
                                className="brut-input"
                            >
                                {timezoneOptions.map((tz) => (
                                    <option key={tz.value} value={tz.value}>
                                        {tz.label}
                                    </option>
                                ))}
                            </select>
                            <p className="mt-1 text-xs text-fg-muted">
                                Semua tenggat disimpan UTC dan dihitung "Hari Ini" sesuai zona waktu ini.
                            </p>
                        </div>

                        <BrutButton type="submit" tone="yellow" isDisabled={form.processing}>
                            {form.processing ? 'Menyimpan...' : 'Simpan Profil'}
                        </BrutButton>
                    </form>
                </BrutCard>

                <BrutCard className="lg:hidden">
                    <h2 className="mb-2 font-display text-lg font-bold">Sesi</h2>
                    <BrutButton
                        type="button"
                        tone="surface"
                        onPress={() => router.post('/logout')}
                        className="w-full"
                    >
                        Keluar dari Akun
                    </BrutButton>
                </BrutCard>

                <BrutCard className="border-accent-pink">
                    <h2 className="mb-2 font-display text-xl font-bold">Hapus Akun</h2>
                    <p className="mb-4 text-sm text-fg-muted max-w-md">
                        Tindakan ini menghapus akun, seluruh tugas, pengingat, dan langganan notifikasi secara permanen.
                    </p>
                    <form onSubmit={handleDeleteAccount} className="space-y-3 max-w-md">
                        <div>
                            <label htmlFor="delete-password" className="mb-1.5 block text-sm font-bold">
                                Konfirmasi kata sandi
                            </label>
                            <input
                                id="delete-password"
                                type="password"
                                placeholder="Masukkan kata sandi saat ini"
                                value={deleteForm.data.password}
                                onChange={(e) => deleteForm.setData('password', e.target.value)}
                                className="brut-input"
                            />
                            {deleteForm.errors.password && (
                                <p className="mt-1 text-xs font-bold text-red-600 dark:text-accent-pink">
                                    {deleteForm.errors.password}
                                </p>
                            )}
                        </div>
                        <BrutButton type="submit" tone="danger" isDisabled={deleteForm.processing}>
                            <Trash2 className="h-4 w-4" />
                            {deleteForm.processing ? 'Menghapus...' : 'Hapus Akun Permanen'}
                        </BrutButton>
                    </form>
                </BrutCard>
            </div>
        </AppLayout>
    );
}
