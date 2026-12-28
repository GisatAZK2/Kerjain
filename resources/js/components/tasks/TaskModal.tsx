import { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { Modal } from '@heroui/react';
import { Bell, X } from 'lucide-react';
import { BrutButton } from '@/components/brut';
import type { TaskItem, TaskPriority, TaskStatus } from '@/types';

const REMINDER_PRESETS = [
    { value: 0, label: 'Saat tenggat' },
    { value: 10, label: '10 menit sebelumnya' },
    { value: 60, label: '1 jam sebelumnya' },
    { value: 1440, label: '1 hari sebelumnya' },
];

interface TaskModalProps {
    isOpen: boolean;
    onClose: () => void;
    task?: TaskItem | null;
    defaultDueDate?: string;
}

interface TaskFormData {
    title: string;
    notes: string;
    status: TaskStatus;
    priority: TaskPriority;
    due_date: string;
    due_time: string;
    label: string;
    reminder_offsets: number[];
    custom_remind_at: string;
}

export function TaskModal({ isOpen, onClose, task, defaultDueDate = '' }: TaskModalProps) {
    const isEditing = Boolean(task);

    const form = useForm<TaskFormData>({
        title: '',
        notes: '',
        status: 'todo',
        priority: 'medium',
        due_date: defaultDueDate,
        due_time: '',
        label: '',
        reminder_offsets: [],
        custom_remind_at: '',
    });

    useEffect(() => {
        if (!isOpen) {
            return;
        }
        form.clearErrors();
        if (task) {
            const offsets = task.reminders
                .map((r) => r.offset_minutes)
                .filter((v): v is number => v !== null);
            const custom = task.reminders.find((r) => r.offset_minutes === null);
            form.setData({
                title: task.title,
                notes: task.notes ?? '',
                status: task.status,
                priority: task.priority,
                due_date: task.due_date ?? '',
                due_time: task.due_time ?? '',
                label: task.label ?? '',
                reminder_offsets: offsets,
                custom_remind_at: custom?.remind_local ?? '',
            });
        } else {
            form.setData({
                title: '',
                notes: '',
                status: 'todo',
                priority: 'medium',
                due_date: defaultDueDate,
                due_time: '',
                label: '',
                reminder_offsets: [],
                custom_remind_at: '',
            });
        }
    }, [isOpen, task, defaultDueDate]);

    const toggleOffset = (offset: number) => {
        const exists = form.data.reminder_offsets.includes(offset);
        form.setData(
            'reminder_offsets',
            exists
                ? form.data.reminder_offsets.filter((item) => item !== offset)
                : [...form.data.reminder_offsets, offset]
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const options = {
            preserveScroll: true,
            onSuccess: () => {
                onClose();
            },
        };

        if (isEditing && task) {
            form.patch(`/tasks/${task.id}`, options);
        } else {
            form.post('/tasks', options);
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onOpenChange={(open) => {
                if (!open) {
                    onClose();
                }
            }}
        >
            <Modal.Backdrop isDismissable className="bg-black/60 backdrop-blur-[2px]">
                <Modal.Container placement="center" scroll="inside" size="md">
                    <Modal.Dialog className="flex max-h-[calc(100dvh-2rem)] w-full max-w-lg flex-col overflow-hidden rounded-[4px] border-[3px] border-border-strong bg-surface p-0 text-fg shadow-[6px_6px_0_0_var(--shadow-color)]">
                        <form
                            onSubmit={handleSubmit}
                            className="flex min-h-0 flex-1 flex-col overflow-hidden"
                        >
                            <Modal.Header className="flex shrink-0 flex-row items-center justify-between gap-3 border-b-[3px] border-border-strong bg-accent-yellow px-5 py-3.5 text-[#0A0A0A]">
                                <Modal.Heading className="min-w-0 font-display text-lg font-bold text-[#0A0A0A]">
                                    {isEditing ? 'Ubah Tugas' : 'Tambah Tugas Cepat'}
                                </Modal.Heading>
                                <button
                                    type="button"
                                    onClick={onClose}
                                    aria-label="Tutup modal"
                                    className="ml-auto flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border-2 border-[#0A0A0A] bg-surface text-fg shadow-[2px_2px_0_0_#0A0A0A] brut-press"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </Modal.Header>

                            <Modal.Body className="m-0 mt-0 min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-5">
                                <div>
                                    <label htmlFor="task-title" className="mb-1.5 block text-sm font-bold">
                                        Judul tugas <span className="text-accent-pink">*</span>
                                    </label>
                                    <input
                                        id="task-title"
                                        type="text"
                                        autoFocus
                                        maxLength={120}
                                        placeholder="Contoh: Kumpul laporan praktikum"
                                        value={form.data.title}
                                        onChange={(e) => form.setData('title', e.target.value)}
                                        className="brut-input"
                                    />
                                    {form.errors.title && (
                                        <p className="mt-1 text-xs font-bold text-red-600 dark:text-accent-pink">
                                            {form.errors.title}
                                        </p>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="task-due-date" className="mb-1.5 block text-sm font-bold">
                                            Tenggat tanggal
                                        </label>
                                        <input
                                            id="task-due-date"
                                            type="date"
                                            value={form.data.due_date}
                                            onChange={(e) => form.setData('due_date', e.target.value)}
                                            className="brut-input"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="task-due-time" className="mb-1.5 block text-sm font-bold">
                                            Jam (opsional)
                                        </label>
                                        <input
                                            id="task-due-time"
                                            type="time"
                                            value={form.data.due_time}
                                            onChange={(e) => form.setData('due_time', e.target.value)}
                                            className="brut-input"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                    <div>
                                        <label htmlFor="task-priority" className="mb-1.5 block text-sm font-bold">
                                            Prioritas
                                        </label>
                                        <select
                                            id="task-priority"
                                            value={form.data.priority}
                                            onChange={(e) =>
                                                form.setData('priority', e.target.value as TaskPriority)
                                            }
                                            className="brut-input"
                                        >
                                            <option value="low">Rendah</option>
                                            <option value="medium">Sedang</option>
                                            <option value="high">Tinggi</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label htmlFor="task-status" className="mb-1.5 block text-sm font-bold">
                                            Status
                                        </label>
                                        <select
                                            id="task-status"
                                            value={form.data.status}
                                            onChange={(e) =>
                                                form.setData('status', e.target.value as TaskStatus)
                                            }
                                            className="brut-input"
                                        >
                                            <option value="todo">Belum</option>
                                            <option value="doing">Dikerjakan</option>
                                            <option value="done">Selesai</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label htmlFor="task-label" className="mb-1.5 block text-sm font-bold">
                                            Label
                                        </label>
                                        <input
                                            id="task-label"
                                            type="text"
                                            maxLength={40}
                                            placeholder="Kuliah"
                                            value={form.data.label}
                                            onChange={(e) => form.setData('label', e.target.value)}
                                            className="brut-input"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="task-notes" className="mb-1.5 block text-sm font-bold">
                                        Catatan (opsional)
                                    </label>
                                    <textarea
                                        id="task-notes"
                                        rows={2}
                                        placeholder="Detail tambahan..."
                                        value={form.data.notes}
                                        onChange={(e) => form.setData('notes', e.target.value)}
                                        className="brut-input min-h-[72px] resize-y"
                                    />
                                </div>

                                {/* Pengingat */}
                                <div className="rounded-[4px] border-2 border-border-strong bg-surface-muted p-3.5 space-y-3">
                                    <div className="flex items-center gap-2 text-sm font-bold">
                                        <Bell className="h-4 w-4" />
                                        Pengingat
                                    </div>

                                    {form.data.due_date ? (
                                        <div className="flex flex-wrap gap-2">
                                            {REMINDER_PRESETS.map((preset) => {
                                                const active = form.data.reminder_offsets.includes(preset.value);
                                                return (
                                                    <button
                                                        key={preset.value}
                                                        type="button"
                                                        onClick={() => toggleOffset(preset.value)}
                                                        className={
                                                            active
                                                                ? 'cursor-pointer rounded-[4px] border-2 border-[#0A0A0A] bg-accent-yellow px-2.5 py-1.5 text-xs font-bold text-[#0A0A0A]'
                                                                : 'cursor-pointer rounded-[4px] border-2 border-border-strong bg-surface px-2.5 py-1.5 text-xs font-bold text-fg'
                                                        }
                                                    >
                                                        {preset.label}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    ) : (
                                        <p className="text-xs text-fg-muted">
                                            Isi tenggat tanggal untuk memakai preset cepat (tanpa jam = pukul 08:00), atau atur waktu kustom di bawah.
                                        </p>
                                    )}

                                    <div>
                                        <label htmlFor="task-custom-remind" className="mb-1 block text-xs font-bold text-fg-muted">
                                            Waktu pengingat kustom (opsional)
                                        </label>
                                        <input
                                            id="task-custom-remind"
                                            type="datetime-local"
                                            value={form.data.custom_remind_at}
                                            onChange={(e) => form.setData('custom_remind_at', e.target.value)}
                                            className="brut-input"
                                        />
                                    </div>
                                </div>
                            </Modal.Body>

                            <Modal.Footer className="mt-0 flex shrink-0 items-center justify-end gap-2.5 border-t-[3px] border-border-strong bg-surface-muted px-5 py-3.5">
                                <BrutButton type="button" tone="surface" onPress={onClose}>
                                    Batal
                                </BrutButton>
                                <BrutButton type="submit" tone="yellow" isDisabled={form.processing}>
                                    {form.processing
                                        ? 'Menyimpan...'
                                        : isEditing
                                          ? 'Simpan Perubahan'
                                          : 'Simpan Tugas'}
                                </BrutButton>
                            </Modal.Footer>
                        </form>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
}
