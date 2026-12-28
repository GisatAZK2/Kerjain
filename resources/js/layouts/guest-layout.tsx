import { useEffect, useState } from 'react';
import { Link } from '@inertiajs/react';
import { CheckSquare, Moon, Sun } from 'lucide-react';
import { applyTheme, getStoredTheme } from '@/lib/theme';
import type { ThemeMode } from '@/types';

export function GuestLayout({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<ThemeMode>('system');

    useEffect(() => {
        setTheme(getStoredTheme());
    }, []);

    const toggleQuickTheme = () => {
        const isDark = document.documentElement.classList.contains('dark');
        const next: ThemeMode = isDark ? 'light' : 'dark';
        applyTheme(next, true);
        setTheme(next);
    };

    const isDarkNow =
        theme === 'dark' ||
        (theme === 'system' &&
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-color-scheme: dark)').matches);

    return (
        <div className="min-h-dvh bg-bg text-fg flex flex-col">
            <header className="sticky top-0 z-30 border-b-[3px] border-border-strong bg-bg">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight"
                    >
                        <span className="flex h-9 w-9 items-center justify-center rounded-[4px] border-[2.5px] border-[#0A0A0A] bg-accent-yellow text-[#0A0A0A] shadow-[2px_2px_0_0_var(--shadow-color)]">
                            <CheckSquare className="h-5 w-5" strokeWidth={2.75} />
                        </span>
                        <span>Kerjain</span>
                    </Link>

                    <div className="flex items-center gap-2 sm:gap-3">
                        <button
                            type="button"
                            onClick={toggleQuickTheme}
                            aria-label="Ganti tema terang atau gelap"
                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[4px] border-2 border-border-strong bg-surface text-fg shadow-[2px_2px_0_0_var(--shadow-color)] brut-press"
                        >
                            {isDarkNow ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                        </button>
                        <Link
                            href="/login"
                            className="inline-flex min-h-[40px] items-center rounded-[4px] border-2 border-border-strong bg-surface px-3.5 text-sm font-bold shadow-[2px_2px_0_0_var(--shadow-color)] brut-press"
                        >
                            Masuk
                        </Link>
                        <Link
                            href="/register"
                            className="hidden sm:inline-flex min-h-[40px] items-center rounded-[4px] border-2 border-[#0A0A0A] bg-accent-yellow px-3.5 text-sm font-bold text-[#0A0A0A] shadow-[2px_2px_0_0_var(--shadow-color)] brut-press"
                        >
                            Daftar
                        </Link>
                    </div>
                </div>
            </header>

            <main className="flex-1">{children}</main>

            <footer className="border-t-[3px] border-border-strong bg-surface-muted py-6">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-sm text-fg-muted sm:flex-row sm:px-6">
                    <p className="font-medium">
                        <strong className="text-fg">Kerjain</strong> — task tracker pribadi dengan pengingat.
                    </p>
                    <p>PWA • Mode Terang/Gelap • Data milikmu sendiri</p>
                </div>
            </footer>
        </div>
    );
}
