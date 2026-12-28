import { Button, type ButtonProps } from '@heroui/react';
import { cn } from '@heroui/react';

export type BrutTone = 'yellow' | 'pink' | 'green' | 'blue' | 'surface' | 'danger' | 'ghost';

export interface BrutButtonProps extends Omit<ButtonProps, 'variant'> {
    tone?: BrutTone;
}

const toneClasses: Record<BrutTone, string> = {
    yellow: 'bg-accent-yellow text-[#0A0A0A] border-[2.5px] border-border-strong shadow-[4px_4px_0_0_var(--shadow-color)] brut-press',
    pink: 'bg-accent-pink text-[#0A0A0A] border-[2.5px] border-border-strong shadow-[4px_4px_0_0_var(--shadow-color)] brut-press',
    green: 'bg-accent-green text-[#0A0A0A] border-[2.5px] border-border-strong shadow-[4px_4px_0_0_var(--shadow-color)] brut-press',
    blue: 'bg-accent-blue text-[#0A0A0A] border-[2.5px] border-border-strong shadow-[4px_4px_0_0_var(--shadow-color)] brut-press',
    surface: 'bg-surface text-fg border-[2.5px] border-border-strong shadow-[4px_4px_0_0_var(--shadow-color)] brut-press',
    danger: 'bg-accent-pink text-[#0A0A0A] border-[2.5px] border-border-strong shadow-[4px_4px_0_0_var(--shadow-color)] brut-press',
    ghost: 'bg-transparent text-fg border-2 border-transparent hover:border-border-strong hover:bg-surface-muted',
};

export function BrutButton({
    tone = 'yellow',
    className,
    children,
    ...props
}: BrutButtonProps) {
    return (
        <Button
            className={cn(
                'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] px-4 py-2 font-display text-sm font-bold tracking-tight cursor-pointer data-[disabled=true]:opacity-50 data-[disabled=true]:cursor-not-allowed',
                toneClasses[tone],
                className
            )}
            {...props}
        >
            {children}
        </Button>
    );
}
