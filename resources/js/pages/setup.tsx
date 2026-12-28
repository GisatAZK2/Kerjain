import { useEffect, useState } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Bell, CheckCircle2, Sparkles } from 'lucide-react';
import { BrutButton, BrutCard } from '@/components/brut';
import { COMMON_TIMEZONES } from '@/lib/date';
import { enablePushNotifications, getPushSupportState, getVapidPublicKey } from '@/lib/push';
import type { SharedProps } from '@/types';

interface SetupProps {
    initialName: string;
    initialTimezone: string;
}

export default function Setup({ initialName, initialTimezone }: SetupProps) {
    const { vapidPublicKey } = usePage<SharedProps>().props;
    const [pushStatus, setPushStatus] = useState<string>('');
    const [pushBusy, setPushBusy] = useState(false);

    const form = useForm({
        name: initialName,
        timezone: initialTimezone,
    });

    useEffect(() => {
        try {
            const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
            if (detected) {
                form.setData('timezone', detected);
            }
        } catch {
            // Biarkan nilai default dari server
        }
    }, []);

    const timezoneOptions = COMMON_TIMEZONES.some((tz) => tz.value === form.data.timezone)
        ? COMMON_TIMEZONES
        : [{ value: form.data.timezone, label: form.data.timezone }, ...COMMON_TIMEZONES];

    const handleEnablePush = async () => {
        setPushBusy(true);
        setPushStatus('');
        try {
            const key = getVapidPublicKey(vapidPublicKey);
            const result = await enablePushNotifications(key);
            if (result.subscribed) {
                setPushStatus('Notifikasi aktif! Kamu akan diingatkan sebelum tenggat.');
            } else if (result.error) {
                setPushStatus(result.error);
            } else if (result.permission === 'denied') {
                setPushStatus('Izin ditolak. Kamu masih bisa mengaktifkannya nanti di Pengaturan.');
            }
        } catch {
            setPushStatus('Belum bisa mengaktifkan notifikasi di perangkat ini.');
        } finally {
            setPushBusy(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post('/setup');
    };

    const canRequestPush = getPushSupportState() !== 'unsupported';

    return (
        <div className="min-h-dvh bg-bg text-fg flex items-center justify-center px-4 py-10">
            <Head title="Setup Awal" />

            <div className="w-full max-w-md space-y-6">
                <div className="text-center space-y-2">
                    <span className="inline-flex items-center gap-1.5 rounded-[4px] border-2 border-[#0A0A0A] bg-accent-yellow px-3 py-1 font-display text-xs font-bold text-[#0A0A0A] shadow-[3px_3px_0_0_var(--shadow-color)]">
                        <Sparkles className="h-3.5 w-3.5" />
                        Langkah terakhir
                    </span>
                    <h1 className="font-display text-3xl font-bold">Kenalan dulu, yuk!</h1>
                    <p className="text-sm text-fg-muted">
                        Cukup sekali di awal agar sapaan dan hitung "Hari Ini" sesuai waktumu.
                    </p>
                </div>

                <BrutCard>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="setup-name" className="mb-1.5 block text-sm font-bold">
                                Nama panggilan <span className="text-accent-pink">*</span>
                            </label>
                            <input
                                id="setup-name"
                                type="text"
                                autoFocus
                                minLength={2}
                                maxLength={40}
                                placeholder="Contoh: Dina"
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
                            <label htmlFor="setup-timezone" className="mb-1.5 block text-sm font-bold">
                                Zona waktu
                            </label>
                            <select
                                id="setup-timezone"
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
                            {form.errors.timezone && (
                                <p className="mt-1 text-xs font-bold text-red-600 dark:text-accent-pink">
                                    {form.errors.timezone}
                                </p>
                            )}
                        </div>

                        {canRequestPush && (
                            <div className="rounded-[4px] border-2 border-border-strong bg-surface-muted p-3.5 space-y-2.5">
                                <div className="flex items-start gap-2.5">
                                    <Bell className="mt-0.5 h-4 w-4 shrink-0" />
                                    <div className="text-xs leading-relaxed">
                                        <p className="font-bold text-fg">Pengingat notifikasi (opsional)</p>
                                        <p className="text-fg-muted">
                                            Aktifkan sekarang agar tidak melewatkan tenggat, atau lewati dulu.
                                        </p>
                                    </div>
                                </div>
                                <BrutButton
                                    type="button"
                                    tone="blue"
                                    isDisabled={pushBusy}
                                    onPress={handleEnablePush}
                                    className="w-full min-h-[40px] text-xs"
                                >
                                    <Bell className="h-3.5 w-3.5" />
                                    {pushBusy ? 'Meminta izin...' : 'Aktifkan notifikasi'}
                                </BrutButton>
                                {pushStatus && (
                                    <p className="flex items-center gap-1.5 text-xs font-bold">
                                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                                        {pushStatus}
                                    </p>
                                )}
                            </div>
                        )}

                        <BrutButton
                            type="submit"
                            tone="yellow"
                            isDisabled={form.processing}
                            className="w-full"
                        >
                            {form.processing ? 'Menyimpan...' : 'Masuk ke Hari Ini'}
                        </BrutButton>
                    </form>
                </BrutCard>
            </div>
        </div>
    );
}
