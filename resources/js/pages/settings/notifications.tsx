import { useEffect, useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Bell, BellOff, BellRing, CheckCheck, Send, Smartphone } from 'lucide-react';
import { cn } from '@heroui/react';
import { AppLayout } from '@/layouts/app-layout';
import { BrutBadge, BrutButton, BrutCard } from '@/components/brut';
import { SettingsTabs } from '@/components/settings/SettingsTabs';
import { formatRelativeDateTime } from '@/lib/date';
import {
    disablePushNotifications,
    enablePushNotifications,
    getActiveSubscription,
    getPushSupportState,
    getVapidPublicKey,
    isIosDevice,
    isStandaloneMode,
    sendTestPushNotification,
    type PushSupportState,
} from '@/lib/push';
import type { NotificationItem, SharedProps } from '@/types';

interface NotificationsPageProps {
    subscriptionsCount: number;
    notifications: NotificationItem[];
    vapidConfigured: boolean;
}

const STATUS_LABELS: Record<PushSupportState, { text: string; tone: 'yellow' | 'green' | 'pink' | 'surface' }> = {
    default: { text: 'Belum diminta', tone: 'yellow' },
    granted: { text: 'Diizinkan', tone: 'green' },
    denied: { text: 'Ditolak', tone: 'pink' },
    unsupported: { text: 'Tidak didukung', tone: 'surface' },
};

export default function SettingsNotifications({
    subscriptionsCount,
    notifications,
    vapidConfigured,
}: NotificationsPageProps) {
    const { auth, vapidPublicKey } = usePage<SharedProps>().props;
    const timezone = auth.user?.timezone ?? 'Asia/Jakarta';

    const [supportState, setSupportState] = useState<PushSupportState>('default');
    const [hasLocalSub, setHasLocalSub] = useState(false);
    const [busyAction, setBusyAction] = useState<'enable' | 'disable' | 'test' | null>(null);
    const busy = busyAction !== null;
    const [feedback, setFeedback] = useState<string>('');
    const [showIosGuide, setShowIosGuide] = useState(false);

    useEffect(() => {
        setSupportState(getPushSupportState());
        setShowIosGuide(isIosDevice() && !isStandaloneMode());

        getActiveSubscription()
            .then((sub) => setHasLocalSub(Boolean(sub)))
            .catch(() => setHasLocalSub(false));
    }, []);

    // Dipanggil LANGSUNG dari event klik pengguna (syarat Safari/iOS).
    const handleEnable = async () => {
        setBusyAction('enable');
        setFeedback('');
        try {
            const key = getVapidPublicKey(vapidPublicKey);
            const result = await enablePushNotifications(key);
            setSupportState(getPushSupportState());
            setHasLocalSub(result.subscribed);

            if (result.subscribed) {
                setFeedback('Notifikasi aktif di perangkat ini!');
                router.reload({ only: ['subscriptionsCount'] });
            } else if (result.error) {
                setFeedback(result.error);
            } else if (result.permission === 'denied') {
                setFeedback('Izin notifikasi ditolak. Aktifkan kembali lewat ikon gembok di pengaturan browser.');
            }
        } catch {
            setFeedback('Gagal mengaktifkan notifikasi. Pastikan memakai HTTPS atau localhost.');
        } finally {
            setBusyAction(null);
        }
    };

    const handleDisable = async () => {
        setBusyAction('disable');
        setFeedback('');
        try {
            await disablePushNotifications();
            setHasLocalSub(false);
            setFeedback('Notifikasi dimatikan di perangkat ini.');
            router.reload({ only: ['subscriptionsCount'] });
        } catch {
            setFeedback('Gagal mematikan langganan.');
        } finally {
            setBusyAction(null);
        }
    };

    const handleTest = async () => {
        setBusyAction('test');
        setFeedback('');
        try {
            const result = await sendTestPushNotification();
            setFeedback(result.message);
            router.reload({ only: ['notifications', 'unreadNotificationsCount'] });
        } finally {
            setBusyAction(null);
        }
    };

    const statusBadge = STATUS_LABELS[supportState];
    const unreadCount = notifications.filter((n) => !n.read_at).length;

    return (
        <AppLayout>
            <Head title="Notifikasi & Pengingat" />

            <h1 className="mb-5 font-display text-3xl font-bold tracking-tight">Pengaturan</h1>
            <SettingsTabs />

            <div className="space-y-6">
                {/* Pengaturan Web Push */}
                <BrutCard className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="flex items-center gap-2 font-display text-xl font-bold">
                            <BellRing className="h-5 w-5" />
                            Notifikasi Push
                        </h2>
                        <BrutBadge tone={statusBadge.tone}>{statusBadge.text}</BrutBadge>
                    </div>

                    <p className="text-sm text-fg-muted leading-relaxed">
                        Kami hanya mengirim notifikasi pengingat tugas yang kamu atur sendiri. Izin browser tidak pernah diminta otomatis saat halaman dimuat.
                    </p>

                    {!vapidConfigured && (
                        <div className="rounded-[4px] border-2 border-[#0A0A0A] bg-accent-yellow p-3 text-xs font-bold text-[#0A0A0A]">
                            Kunci VAPID belum terpasang di server. Jalankan <code>php artisan webpush:vapid</code> di lingkungan lokal (untuk Windows/Laragon, atur <code>OPENSSL_CONF</code>).
                        </div>
                    )}

                    {showIosGuide && (
                        <div className="flex items-start gap-3 rounded-[4px] border-2 border-[#0A0A0A] bg-accent-blue p-3.5 text-sm text-[#0A0A0A]">
                            <Smartphone className="mt-0.5 h-5 w-5 shrink-0" />
                            <div className="space-y-1">
                                <p className="font-bold">Panduan iPhone / iPad (iOS 16.4+)</p>
                                <p className="text-xs leading-relaxed">
                                    Di iOS, notifikasi web hanya aktif jika aplikasi dipasang ke Layar Utama. Ketuk tombol <strong>Bagikan</strong> di Safari → <strong>Tambah ke Layar Utama</strong> → buka Kerjain dari ikon baru → aktifkan notifikasi di sini.
                                </p>
                            </div>
                        </div>
                    )}

                    {supportState === 'denied' && (
                        <div className="rounded-[4px] border-2 border-[#0A0A0A] bg-accent-pink p-3 text-xs font-bold text-[#0A0A0A]">
                            Izin notifikasi sedang diblokir browser. Buka pengaturan situs (ikon gembok/info di bilah alamat) → ubah izin Notifikasi menjadi "Izinkan" → muat ulang halaman.
                        </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2.5">
                        {supportState !== 'unsupported' && !hasLocalSub && (
                            <BrutButton tone="yellow" isDisabled={busy} onPress={handleEnable}>
                                <Bell className="h-4 w-4" />
                                {busyAction === 'enable' ? 'Memproses...' : 'Aktifkan notifikasi'}
                            </BrutButton>
                        )}

                        {hasLocalSub && (
                            <BrutButton tone="surface" isDisabled={busy} onPress={handleDisable}>
                                <BellOff className="h-4 w-4" />
                                {busyAction === 'disable' ? 'Memproses...' : 'Matikan notifikasi'}
                            </BrutButton>
                        )}

                        <BrutButton tone="green" isDisabled={busy} onPress={handleTest}>
                            <Send className="h-4 w-4" />
                            {busyAction === 'test' ? 'Mengirim...' : 'Kirim notifikasi tes'}
                        </BrutButton>
                    </div>

                    <p className="text-xs text-fg-muted">
                        Perangkat terdaftar di akun ini: <strong className="text-fg">{subscriptionsCount}</strong>
                    </p>

                    {feedback && (
                        <div
                            role="status"
                            className="rounded-[4px] border-2 border-border-strong bg-surface-muted p-3 text-xs font-bold"
                        >
                            {feedback}
                        </div>
                    )}
                </BrutCard>

                {/* Kotak Masuk Notifikasi (FR-09) */}
                <BrutCard className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="font-display text-xl font-bold">
                            Kotak Masuk Notifikasi ({unreadCount} belum dibaca)
                        </h2>
                        {unreadCount > 0 && (
                            <BrutButton
                                type="button"
                                tone="surface"
                                onPress={() => router.post('/settings/notifications/read-all', {}, { preserveScroll: true })}
                                className="min-h-[38px] px-3 py-1 text-xs"
                            >
                                <CheckCheck className="h-3.5 w-3.5" />
                                Tandai semua dibaca
                            </BrutButton>
                        )}
                    </div>

                    <p className="text-xs text-fg-muted">
                        Cadangan otomatis bila notifikasi push ditolak atau perangkat belum mendukung Web Push.
                    </p>

                    {notifications.length === 0 ? (
                        <p className="rounded-[4px] border-2 border-dashed border-border-strong bg-surface-muted p-6 text-center text-sm text-fg-muted">
                            Belum ada notifikasi yang masuk.
                        </p>
                    ) : (
                        <div className="space-y-2.5">
                            {notifications.map((item) => {
                                const isUnread = !item.read_at;
                                return (
                                    <div
                                        key={item.id}
                                        className={cn(
                                            'flex flex-col gap-2 rounded-[4px] border-2 border-border-strong p-3.5 sm:flex-row sm:items-center sm:justify-between',
                                            isUnread ? 'bg-accent-yellow text-[#0A0A0A]' : 'bg-surface-muted text-fg'
                                        )}
                                    >
                                        <div className="min-w-0 space-y-0.5">
                                            <p className="font-display text-sm font-bold">{item.title}</p>
                                            {item.body && (
                                                <p className={cn('text-xs', isUnread ? 'opacity-90' : 'text-fg-muted')}>
                                                    {item.body}
                                                </p>
                                            )}
                                            <p className={cn('text-[11px] font-medium', isUnread ? 'opacity-80' : 'text-fg-muted')}>
                                                {formatRelativeDateTime(item.created_at, timezone)}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2 shrink-0">
                                            <Link
                                                href={item.url}
                                                onClick={() => {
                                                    if (isUnread) {
                                                        router.post(`/settings/notifications/${item.id}/read`, {}, { preserveScroll: true });
                                                    }
                                                }}
                                                className="inline-flex min-h-[34px] items-center rounded-[4px] border-2 border-[#0A0A0A] bg-surface px-2.5 text-xs font-bold text-fg"
                                            >
                                                Buka
                                            </Link>
                                            {isUnread && (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        router.post(`/settings/notifications/${item.id}/read`, {}, { preserveScroll: true })
                                                    }
                                                    className="inline-flex min-h-[34px] cursor-pointer items-center rounded-[4px] border-2 border-[#0A0A0A] bg-accent-green px-2.5 text-xs font-bold text-[#0A0A0A]"
                                                >
                                                    Dibaca
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </BrutCard>
            </div>
        </AppLayout>
    );
}
