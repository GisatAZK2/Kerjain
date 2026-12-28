import { cn } from '@heroui/react';
import type { TaskPriority } from '@/types';

const priorityConfig: Record<TaskPriority, { label: string; cls: string }> = {
    high: {
        label: 'Tinggi',
        cls: 'bg-accent-pink text-[#0A0A0A]',
    },
    medium: {
        label: 'Sedang',
        cls: 'bg-accent-yellow text-[#0A0A0A]',
    },
    low: {
        label: 'Rendah',
        cls: 'bg-accent-green text-[#0A0A0A]',
    },
};

export function PriorityBadge({
    priority,
    className,
}: {
    priority: TaskPriority;
    className?: string;
}) {
    const cfg = priorityConfig[priority];
    return (
        <span
            className={cn(
                'inline-flex items-center rounded-[3px] border-2 border-[#0A0A0A] px-2 py-0.5 text-xs font-bold leading-none dark:border-[#F5F5F5]',
                cfg.cls,
                className
            )}
        >
            {cfg.label}
        </span>
    );
}

export function BrutBadge({
    children,
    tone = 'surface',
    className,
}: {
    children: React.ReactNode;
    tone?: 'surface' | 'yellow' | 'pink' | 'green' | 'blue';
    className?: string;
}) {
    const map = {
        surface: 'bg-surface-muted text-fg border-border-strong',
        yellow: 'bg-accent-yellow text-[#0A0A0A] border-[#0A0A0A] dark:border-[#F5F5F5]',
        pink: 'bg-accent-pink text-[#0A0A0A] border-[#0A0A0A] dark:border-[#F5F5F5]',
        green: 'bg-accent-green text-[#0A0A0A] border-[#0A0A0A] dark:border-[#F5F5F5]',
        blue: 'bg-accent-blue text-[#0A0A0A] border-[#0A0A0A] dark:border-[#F5F5F5]',
    };
    return (
        <span
            className={cn(
                'inline-flex items-center gap-1 rounded-[3px] border-2 px-2 py-0.5 text-xs font-bold leading-none',
                map[tone],
                className
            )}
        >
            {children}
        </span>
    );
}
