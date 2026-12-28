function getCsrfToken(): string {
    const meta = document.querySelector('meta[name="csrf-token"]');
    return meta?.getAttribute('content') ?? '';
}

function urlBase64ToUint8Array(base64String: string): Uint8Array<ArrayBuffer> {
    const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
    const rawData = window.atob(base64);
    const buffer = new ArrayBuffer(rawData.length);
    const outputArray = new Uint8Array(buffer);
    for (let i = 0; i < rawData.length; i += 1) {
        outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
}

export type PushSupportState =
    | 'unsupported'
    | 'default'
    | 'granted'
    | 'denied';

export function isIosDevice(): boolean {
    if (typeof navigator === 'undefined') {
        return false;
    }
    return (
        /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
    );
}

export function isStandaloneMode(): boolean {
    if (typeof window === 'undefined') {
        return false;
    }
    return (
        window.matchMedia('(display-mode: standalone)').matches ||
        Boolean((navigator as Navigator & { standalone?: boolean }).standalone)
    );
}

export function getPushSupportState(): PushSupportState {
    if (
        typeof window === 'undefined' ||
        !('Notification' in window) ||
        !('serviceWorker' in navigator) ||
        !('PushManager' in window)
    ) {
        return 'unsupported';
    }
    return Notification.permission as PushSupportState;
}

export async function getActiveSubscription(): Promise<PushSubscription | null> {
    if (!('serviceWorker' in navigator)) {
        return null;
    }
    const registration = await navigator.serviceWorker.ready;
    return registration.pushManager.getSubscription();
}

export function getVapidPublicKey(fallback?: string | null): string {
    const meta = document.querySelector('meta[name="vapid-public-key"]');
    return meta?.getAttribute('content') || fallback || '';
}

/**
 * WAJIB dipanggil langsung dari event klik pengguna (syarat Safari iOS/iPadOS 16.4+).
 */
export async function enablePushNotifications(vapidPublicKey: string): Promise<{
    permission: NotificationPermission;
    subscribed: boolean;
    error?: string;
}> {
    if (getPushSupportState() === 'unsupported') {
        return {
            permission: 'denied',
            subscribed: false,
            error: 'Browser ini belum mendukung Web Push.',
        };
    }

    if (!vapidPublicKey) {
        return {
            permission: Notification.permission,
            subscribed: false,
            error: 'Kunci VAPID belum dikonfigurasi di server (.env).',
        };
    }

    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
        return { permission, subscribed: false };
    }

    const registration = await navigator.serviceWorker.ready;
    let subscription = await registration.pushManager.getSubscription();

    if (!subscription) {
        subscription = await registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
        });
    }

    const json = subscription.toJSON();
    const res = await fetch('/push/subscriptions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            'X-CSRF-TOKEN': getCsrfToken(),
        },
        body: JSON.stringify({
            endpoint: json.endpoint,
            keys: json.keys,
            contentEncoding:
                (PushManager as typeof PushManager & { supportedContentEncodings?: string[] })
                    .supportedContentEncodings?.[0] ?? 'aesgcm',
        }),
    });

    if (!res.ok) {
        return {
            permission,
            subscribed: false,
            error: 'Gagal menyimpan langganan notifikasi ke server.',
        };
    }

    return { permission, subscribed: true };
}

export async function disablePushNotifications(): Promise<void> {
    const subscription = await getActiveSubscription();
    if (!subscription) {
        return;
    }

    await fetch('/push/subscriptions', {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            'X-CSRF-TOKEN': getCsrfToken(),
        },
        body: JSON.stringify({ endpoint: subscription.endpoint }),
    });

    await subscription.unsubscribe();
}

export async function sendTestPushNotification(): Promise<{ ok: boolean; message: string }> {
    const res = await fetch('/push/test', {
        method: 'POST',
        headers: {
            Accept: 'application/json',
            'X-CSRF-TOKEN': getCsrfToken(),
        },
    });

    if (!res.ok) {
        return { ok: false, message: 'Gagal mengirim notifikasi tes.' };
    }
    return { ok: true, message: 'Notifikasi tes dikirim! Cek kotak masuk atau notifikasi perangkat.' };
}
