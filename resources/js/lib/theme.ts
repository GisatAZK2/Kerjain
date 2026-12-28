import type { ThemeMode } from '@/types';

const STORAGE_KEY = 'kerjain-theme';

export function getStoredTheme(): ThemeMode {
    if (typeof window === 'undefined') {
        return 'system';
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === 'light' || raw === 'dark' || raw === 'system') {
        return raw;
    }
    return 'system';
}

export function applyTheme(mode: ThemeMode, persist = true): void {
    if (typeof window === 'undefined') {
        return;
    }

    if (persist) {
        window.localStorage.setItem(STORAGE_KEY, mode);
    }

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = mode === 'dark' || (mode === 'system' && prefersDark);

    document.documentElement.classList.toggle('dark', isDark);

    const metaTheme = document.querySelector('meta[name="theme-color"]:not([media])');
    if (metaTheme) {
        metaTheme.setAttribute('content', isDark ? '#000000' : '#FFD60A');
    }
}

export function syncThemeFromServer(serverTheme: ThemeMode): void {
    applyTheme(serverTheme, true);
}

export function subscribeSystemTheme(callback: () => void): () => void {
    if (typeof window === 'undefined') {
        return () => {};
    }
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => {
        if (getStoredTheme() === 'system') {
            applyTheme('system', false);
            callback();
        }
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
}
