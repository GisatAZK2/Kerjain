import { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { Laptop, Moon, Sun } from 'lucide-react';
import { cn } from '@heroui/react';
import { AppLayout } from '@/layouts/app-layout';
import { BrutCard } from '@/components/brut';
import { SettingsTabs } from '@/components/settings/SettingsTabs';
import { applyTheme } from '@/lib/theme';
import type { ThemeMode } from '@/types';

const THEME_OPTIONS: {
    value: ThemeMode;
    label: string;
    desc: string;
    icon: typeof Sun;
    previewCls: string;
}[] = [
    {
        value: 'system',
        label: 'Ikuti sistem',
        desc: 'Otomatis menyesuaikan tema perangkatmu.',
        icon: Laptop,
        previewCls: 'bg-gradient-to-br from-[#FFFDF5] via-[#FFFDF5] to-[#000000]',
    },
    {
        value: 'light',
        label: 'Terang',
        desc: 'Latar krem hangat, border dan bayangan hitam tegas.',
        icon: Sun,
        previewCls: 'bg-[#FFFDF5]',
    },
    {
        value: 'dark',
        label: 'Gelap',
        desc: 'Latar hitam murni dengan bayangan aksen kuning.',
        icon: Moon,
        previewCls: 'bg-[#000000]',
    },
];

export default function SettingsAppearance({ theme }: { theme: ThemeMode }) {
    const [selected, setSelected] = useState<ThemeMode>(theme);

    const handleChoose = (mode: ThemeMode) => {
        setSelected(mode);
        applyTheme(mode, true);
        router.patch('/settings/appearance', { theme: mode }, { preserveScroll: true });
    };

    return (
        <AppLayout>
            <Head title="Tema Tampilan" />

            <h1 className="mb-5 font-display text-3xl font-bold tracking-tight">Pengaturan</h1>
            <SettingsTabs />

            <BrutCard>
                <h2 className="mb-1 font-display text-xl font-bold">Tema Terang / Gelap</h2>
                <p className="mb-5 text-sm text-fg-muted">
                    Tersimpan instan di perangkat ini dan disinkronkan ke akunmu untuk perangkat lain.
                </p>

                <div className="grid gap-4 sm:grid-cols-3">
                    {THEME_OPTIONS.map((opt) => {
                        const Icon = opt.icon;
                        const active = selected === opt.value;
                        return (
                            <button
                                key={opt.value}
                                type="button"
                                onClick={() => handleChoose(opt.value)}
                                aria-pressed={active}
                                className={cn(
                                    'flex cursor-pointer flex-col items-start gap-3 rounded-[4px] border-[3px] p-4 text-left shadow-[4px_4px_0_0_var(--shadow-color)] brut-press',
                                    active
                                        ? 'border-border-strong bg-accent-yellow text-[#0A0A0A]'
                                        : 'border-border-strong bg-surface text-fg'
                                )}
                            >
                                <div
                                    className={cn(
                                        'h-16 w-full rounded-[4px] border-2 border-[#0A0A0A]',
                                        opt.previewCls
                                    )}
                                />
                                <div className="flex items-center gap-2 font-display text-base font-bold">
                                    <Icon className="h-4 w-4" />
                                    {opt.label}
                                </div>
                                <p className={cn('text-xs leading-relaxed', active ? 'opacity-90' : 'text-fg-muted')}>
                                    {opt.desc}
                                </p>
                            </button>
                        );
                    })}
                </div>
            </BrutCard>
        </AppLayout>
    );
}
