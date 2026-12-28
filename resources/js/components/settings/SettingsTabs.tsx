import { Link, usePage } from '@inertiajs/react';
import { Bell, Palette, User } from 'lucide-react';
import { cn } from '@heroui/react';

export function SettingsTabs() {
    const { url } = usePage();

    const tabs = [
        { href: '/settings/profile', label: 'Profil', icon: User, active: url.startsWith('/settings/profile') },
        { href: '/settings/appearance', label: 'Tema', icon: Palette, active: url.startsWith('/settings/appearance') },
        { href: '/settings/notifications', label: 'Notifikasi', icon: Bell, active: url.startsWith('/settings/notifications') },
    ];

    return (
        <div className="mb-6 flex flex-wrap gap-2">
            {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                    <Link
                        key={tab.href}
                        href={tab.href}
                        className={cn(
                            'inline-flex min-h-[42px] items-center gap-2 rounded-[4px] border-[2.5px] border-border-strong px-4 py-2 font-display text-sm font-bold shadow-[3px_3px_0_0_var(--shadow-color)] brut-press',
                            tab.active
                                ? 'bg-accent-yellow text-[#0A0A0A]'
                                : 'bg-surface text-fg'
                        )}
                    >
                        <Icon className="h-4 w-4" />
                        {tab.label}
                    </Link>
                );
            })}
        </div>
    );
}
