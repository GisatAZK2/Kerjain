import { Card, cn } from '@heroui/react';
import type { ReactNode } from 'react';

export interface BrutCardProps {
    children: ReactNode;
    className?: string;
    tone?: 'surface' | 'yellow' | 'pink' | 'green' | 'blue' | 'muted';
}

const cardTones = {
    surface: 'bg-surface text-fg',
    muted: 'bg-surface-muted text-fg',
    yellow: 'bg-accent-yellow text-[#0A0A0A]',
    pink: 'bg-accent-pink text-[#0A0A0A]',
    green: 'bg-accent-green text-[#0A0A0A]',
    blue: 'bg-accent-blue text-[#0A0A0A]',
};

export function BrutCard({
    children,
    className,
    tone = 'surface',
}: BrutCardProps) {
    return (
        <Card
            className={cn(
                'rounded-[4px] border-[3px] border-border-strong p-5 shadow-[4px_4px_0_0_var(--shadow-color)] dark:border-[2.5px]',
                cardTones[tone],
                className
            )}
        >
            {children}
        </Card>
    );
}

export const BrutCardHeader = Card.Header;
export const BrutCardTitle = Card.Title;
export const BrutCardDescription = Card.Description;
export const BrutCardContent = Card.Content;
export const BrutCardFooter = Card.Footer;
