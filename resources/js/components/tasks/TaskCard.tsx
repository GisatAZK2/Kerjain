import { router } from '@inertiajs/react';
import { Bell, Calendar, Check, Pencil, Trash2 } from 'lucide-react';
import { cn } from '@heroui/react';
import { BrutBadge, PriorityBadge } from '@/components/brut';
import { formatDueDate } from '@/lib/date';
import type { TaskItem } from '@/types';

interface TaskCardProps {
    task: TaskItem;
    timezone: string;
    onEdit: (task: TaskItem) => void;
    highlighted?: boolean;
}

export function TaskCard({ task, timezone, onEdit, highlighted = false }: TaskCardProps) {
    const isDone = task.status === 'done';

    const handleToggle = () => {
        router.patch(`/tasks/${task.id}/toggle`, {}, { preserveScroll: true });
    };

    const handleDelete = () => {
        router.delete(`/tasks/${task.id}`, { preserveScroll: true });
    };

    return (
        <article
            className={cn(
                'flex items-start gap-3 rounded-[4px] border-[2.5px] border-border-strong bg-surface p-3.5 sm:p-4 shadow-[3px_3px_0_0_var(--shadow-color)] transition-all',
                isDone && 'opacity-75 bg-surface-muted',
                highlighted && 'ring-4 ring-accent-yellow'
            )}
        >
            <button
                type="button"
                onClick={handleToggle}
                aria-label={isDone ? `Batalkan selesai: ${task.title}` : `Tandai selesai: ${task.title}`}
                aria-pressed={isDone}
                className={cn(
                    'mt-0.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border-[2.5px] border-border-strong transition-colors',
                    isDone
                        ? 'bg-accent-green text-[#0A0A0A]'
                        : 'bg-surface hover:bg-accent-yellow text-transparent'
                )}
            >
                <Check className="h-4 w-4" strokeWidth={3.5} />
            </button>

            <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3
                        className={cn(
                            'font-display text-base font-bold leading-snug break-words',
                            isDone && 'line-through text-fg-muted'
                        )}
                    >
                        {task.title}
                    </h3>
                    <div className="flex items-center gap-1 shrink-0">
                        <button
                            type="button"
                            onClick={() => onEdit(task)}
                            aria-label={`Ubah tugas: ${task.title}`}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border-2 border-transparent hover:border-border-strong hover:bg-surface-muted"
                        >
                            <Pencil className="h-4 w-4" />
                        </button>
                        <button
                            type="button"
                            onClick={handleDelete}
                            aria-label={`Hapus tugas: ${task.title}`}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border-2 border-transparent hover:border-[#0A0A0A] hover:bg-accent-pink hover:text-[#0A0A0A]"
                        >
                            <Trash2 className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                {task.notes && (
                    <p className="mt-1 text-sm text-fg-muted break-words line-clamp-2">{task.notes}</p>
                )}

                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <PriorityBadge priority={task.priority} />

                    {task.status === 'doing' && (
                        <BrutBadge tone="blue">Dikerjakan</BrutBadge>
                    )}

                    {task.due_at && (
                        <BrutBadge tone={task.is_overdue ? 'pink' : 'surface'}>
                            <Calendar className="h-3 w-3" />
                            {task.is_overdue ? 'Terlambat · ' : ''}
                            {formatDueDate(task.due_at, task.due_has_time, timezone)}
                        </BrutBadge>
                    )}

                    {task.reminders.length > 0 && !isDone && (
                        <BrutBadge tone="yellow">
                            <Bell className="h-3 w-3" />
                            {task.reminders.length} pengingat
                        </BrutBadge>
                    )}

                    {task.label && (
                        <BrutBadge tone="surface">#{task.label}</BrutBadge>
                    )}
                </div>
            </div>
        </article>
    );
}
