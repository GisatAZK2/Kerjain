import { useEffect, useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import {
    Bell,
    CalendarCheck2,
    CheckSquare,
    Download,
    ListTodo,
    LogOut,
    Moon,
    Plus,
    RefreshCw,
    Settings,
    Sun,
    Undo2,
    X,
} from 'lucide-react';
import { cn } from '@heroui/react';
import { applyTheme, subscribeSystemTheme, syncThemeFromServer } from '@/lib/theme';
import type { SharedProps, ThemeMode } from '@/types';

interface BeforeInstallPromptEvent extends Event {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface AppLayoutProps {
    children: React.ReactNode;
    title?: string;
    onQuickAdd?: () => void;
}

export function AppLayout({ children, onQuickAdd }: AppLayoutProps) {
    const page = usePage<SharedProps>();
    const { auth, unreadNotificationsCount, flash } = page.props;
    const currentUrl = page.url;
    const user = auth.user;

    const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
    const [swWaiting, setSwWaiting] = useState<ServiceWorkerRegistration | null>(null);
    const [dismissFlash, setDismissFlash] = useState(false);

    useEffect(() => {
        if (user?.theme) {
            syncThemeFromServer(user.theme);
        }
        return subscribeSystemTheme(() => {});
    }, [user?.theme]);

    useEffect(() => {
        setDismissFlash(false);
    }, [flash.success, flash.error, flash.undoTaskId]);

    useEffect(() => {
        const handleInstall = (e: Event) => {
            e.preventDefault();
            setInstallPrompt(e as BeforeInstallPromptEvent);
        };
        const handleSwUpdate = (e: Event) => {
            const custom = e as CustomEvent<ServiceWorkerRegistration>;
            setSwWaiting(custom.detail);
        };
        window.addEventListener('beforeinstallprompt', handleInstall);
        window.addEventListener('kerjain:sw-update', handleSwUpdate);
        return () => {
            window.removeEventListener('beforeinstallprompt', handleInstall);
            window.removeEventListener('kerjain:sw-update', handleSwUpdate);
        };
    }, []);

    const handleInstallClick = async () => {
        if (!installPrompt) {
            return;
        }
        await installPrompt.prompt();
        await installPrompt.userChoice;
        setInstallPrompt(null);
    };

    const handleReloadSw = () => {
        swWaiting?.waiting?.postMessage({ type: 'SKIP_WAITING' });
        window.location.reload();
    };

    const handleQuickThemeToggle = () => {
        const isDark = document.documentElement.classList.contains('dark');
        const next: ThemeMode = isDark ? 'light' : 'dark';
        applyTheme(next, true);
        router.patch(
            '/settings/appearance',
            { theme: next },
            { preserveScroll: true, preserveState: true }
        );
    };

    const handleUndo = () => {
        if (!flash.undoTaskId) {
            return;
        }
        router.post(`/tasks/${flash.undoTaskId}/restore`, {}, { preserveScroll: true });
    };

    const handleLogout = () => {
        router.post('/logout');
    };

    const navItems = [
        { href: '/today', label: 'Hari Ini', icon: CalendarCheck2, active: currentUrl.startsWith('/today') },
        { href: '/tasks', label: 'Semua Tugas', icon: ListTodo, active: currentUrl.startsWith('/tasks') },
        {
            href: '/settings/notifications',
            label: 'Notifikasi',
            icon: Bell,
            active: currentUrl.startsWith('/settings/notifications'),
            badge: unreadNotificationsCount,
        },
        {
            href: '/settings/profile',
            label: 'Pengaturan',
            icon: Settings,
            active: currentUrl.startsWith('/settings') && !currentUrl.startsWith('/settings/notifications'),
        },
    ];

    const isDarkNow =
        typeof document !== 'undefined' && document.documentElement.classList.contains('dark');

    return (
        <div className="min-h-dvh bg-bg text-fg flex flex-col lg:flex-row">
            {/* Sidebar Desktop */}
            <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r-[3px] border-border-strong bg-surface z-30">
                <div className="flex items-center gap-2.5 border-b-[3px] border-border-strong px-5 py-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-[4px] border-[2.5px] border-[#0A0A0A] bg-accent-yellow text-[#0A0A0A] shadow-[2px_2px_0_0_var(--shadow-color)]">
                        <CheckSquare className="h-5 w-5" strokeWidth={2.75} />
                    </span>
                    <span className="font-display text-xl font-bold tracking-tight">Kerjain</span>
                </div>

                <div className="flex-1 overflow-y-auto px-4 py-5 space-y-2">
                    {onQuickAdd && (
                        <button
                            type="button"
                            onClick={onQuickAdd}
                            className="mb-4 flex w-full min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[4px] border-[2.5px] border-[#0A0A0A] bg-accent-yellow px-4 py-2.5 font-display text-sm font-bold text-[#0A0A0A] shadow-[4px_4px_0_0_var(--shadow-color)] brut-press"
                        >
                            <Plus className="h-4 w-4" strokeWidth={3} />
                            Tambah Tugas
                        </button>
                    )}

                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    'flex min-h-[44px] items-center justify-between rounded-[4px] border-2 px-3.5 py-2 text-sm font-bold transition-colors',
                                    item.active
                                        ? 'border-border-strong bg-accent-yellow text-[#0A0A0A] shadow-[3px_3px_0_0_var(--shadow-color)]'
                                        : 'border-transparent text-fg hover:border-border-strong hover:bg-surface-muted'
                                )}
                            >
                                <span className="flex items-center gap-2.5">
                                    <Icon className="h-4 w-4" strokeWidth={2.5} />
                                    {item.label}
                                </span>
                                {item.badge && item.badge > 0 ? (
                                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-[3px] border-2 border-[#0A0A0A] bg-accent-pink px-1 text-[11px] font-bold text-[#0A0A0A]">
                                        {item.badge}
                                    </span>
                                ) : null}
                            </Link>
                        );
                    })}

                    {installPrompt && (
                        <button
                            type="button"
                            onClick={handleInstallClick}
                            className="mt-4 flex w-full min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-[4px] border-2 border-[#0A0A0A] bg-accent-green px-3 py-2 text-xs font-bold text-[#0A0A0A] shadow-[3px_3px_0_0_var(--shadow-color)] brut-press"
                        >
                            <Download className="h-4 w-4" />
                            Pasang Aplikasi
                        </button>
                    )}
                </div>

                <div className="border-t-[3px] border-border-strong p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                            <p className="truncate font-display text-sm font-bold">{user?.name || 'Pengguna'}</p>
                            <p className="truncate text-xs text-fg-muted">{user?.timezone}</p>
                        </div>
                        <button
                            type="button"
                            onClick={handleQuickThemeToggle}
                            aria-label="Ganti tema"
                            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border-2 border-border-strong bg-surface-muted text-fg shadow-[2px_2px_0_0_var(--shadow-color)] brut-press"
                        >
                            {isDarkNow ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                        </button>
                    </div>
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full min-h-[40px] cursor-pointer items-center justify-center gap-2 rounded-[4px] border-2 border-border-strong bg-surface px-3 text-xs font-bold shadow-[2px_2px_0_0_var(--shadow-color)] brut-press"
                    >
                        <LogOut className="h-3.5 w-3.5" />
                        Keluar
                    </button>
                </div>
            </aside>

            {/* Header Mobile */}
            <header className="sticky top-0 z-30 flex items-center justify-between border-b-[3px] border-border-strong bg-surface px-4 py-3 lg:hidden">
                <Link href="/today" className="inline-flex items-center gap-2 font-display text-lg font-bold">
                    <span className="flex h-8 w-8 items-center justify-center rounded-[4px] border-2 border-[#0A0A0A] bg-accent-yellow text-[#0A0A0A] shadow-[2px_2px_0_0_var(--shadow-color)]">
                        <CheckSquare className="h-4 w-4" strokeWidth={2.75} />
                    </span>
                    Kerjain
                </Link>
                <div className="flex items-center gap-2">
                    {installPrompt && (
                        <button
                            type="button"
                            onClick={handleInstallClick}
                            aria-label="Pasang aplikasi"
                            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[4px] border-2 border-[#0A0A0A] bg-accent-green text-[#0A0A0A] shadow-[2px_2px_0_0_var(--shadow-color)]"
                        >
                            <Download className="h-4 w-4" />
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={handleQuickThemeToggle}
                        aria-label="Ganti tema"
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[4px] border-2 border-border-strong bg-surface-muted shadow-[2px_2px_0_0_var(--shadow-color)]"
                    >
                        {isDarkNow ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                    </button>
                    <Link
                        href="/settings/notifications"
                        aria-label="Notifikasi"
                        className="relative flex h-9 w-9 items-center justify-center rounded-[4px] border-2 border-border-strong bg-surface shadow-[2px_2px_0_0_var(--shadow-color)]"
                    >
                        <Bell className="h-4 w-4" />
                        {unreadNotificationsCount > 0 && (
                            <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-[2px] border border-[#0A0A0A] bg-accent-pink px-0.5 text-[10px] font-bold text-[#0A0A0A]">
                                {unreadNotificationsCount}
                            </span>
                        )}
                    </Link>
                </div>
            </header>

            {/* Konten Utama */}
            <main className="flex-1 lg:pl-64 pb-24 lg:pb-10">
                <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6 lg:py-8">
                    {swWaiting && (
                        <div className="mb-4 flex items-center justify-between gap-3 rounded-[4px] border-[2.5px] border-[#0A0A0A] bg-accent-blue p-3 text-sm font-bold text-[#0A0A0A] shadow-[4px_4px_0_0_var(--shadow-color)]">
                            <span>Ada versi baru Kerjain!</span>
                            <button
                                type="button"
                                onClick={handleReloadSw}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border-2 border-[#0A0A0A] bg-surface px-3 py-1.5 text-xs font-bold text-fg"
                            >
                                <RefreshCw className="h-3.5 w-3.5" />
                                Muat ulang
                            </button>
                        </div>
                    )}

                    {!dismissFlash && (flash.success || flash.error || flash.undoTaskId) && (
                        <div
                            role="status"
                            className={cn(
                                'mb-4 flex items-center justify-between gap-3 rounded-[4px] border-[2.5px] border-[#0A0A0A] px-4 py-3 text-sm font-bold text-[#0A0A0A] shadow-[4px_4px_0_0_var(--shadow-color)]',
                                flash.error ? 'bg-accent-pink' : 'bg-accent-green'
                            )}
                        >
                            <span>{flash.error || flash.success}</span>
                            <div className="flex items-center gap-2 shrink-0">
                                {flash.undoTaskId && (
                                    <button
                                        type="button"
                                        onClick={handleUndo}
                                        className="inline-flex cursor-pointer items-center gap-1 rounded-[4px] border-2 border-[#0A0A0A] bg-accent-yellow px-2.5 py-1 text-xs font-bold text-[#0A0A0A]"
                                    >
                                        <Undo2 className="h-3.5 w-3.5" />
                                        Urungkan
                                    </button>
                                )}
                                <button
                                    type="button"
                                    onClick={() => setDismissFlash(true)}
                                    aria-label="Tutup pesan"
                                    className="cursor-pointer p-1"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    )}

                    {children}
                </div>
            </main>

            {/* Tombol Mengambang "+" Mobile */}
            {onQuickAdd && (
                <button
                    type="button"
                    onClick={onQuickAdd}
                    aria-label="Tambah tugas cepat"
                    className="fixed bottom-20 right-4 z-40 flex h-14 w-14 cursor-pointer items-center justify-center rounded-[4px] border-[3px] border-[#0A0A0A] bg-accent-yellow text-[#0A0A0A] shadow-[4px_4px_0_0_var(--shadow-color)] brut-press lg:hidden"
                >
                    <Plus className="h-7 w-7" strokeWidth={3} />
                </button>
            )}

            {/* Bottom Nav Mobile */}
            <nav
                aria-label="Navigasi utama"
                className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t-[3px] border-border-strong bg-surface px-1 py-1.5 lg:hidden"
            >
                {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                'relative flex min-h-[48px] flex-1 flex-col items-center justify-center gap-0.5 rounded-[4px] border-2 px-1 text-[11px] font-bold',
                                item.active
                                    ? 'border-[#0A0A0A] bg-accent-yellow text-[#0A0A0A]'
                                    : 'border-transparent text-fg-muted'
                            )}
                        >
                            <Icon className="h-4 w-4" strokeWidth={2.5} />
                            <span className="truncate max-w-full">{item.label.split(' ')[0]}</span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
