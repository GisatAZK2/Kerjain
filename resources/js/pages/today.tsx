import { useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { AlertTriangle, ArrowRight, CalendarCheck2, CheckCircle2, Plus } from 'lucide-react';
import { AppLayout } from '@/layouts/app-layout';
import { BrutButton, BrutCard } from '@/components/brut';
import { TaskCard } from '@/components/tasks/TaskCard';
import { TaskModal } from '@/components/tasks/TaskModal';
import type { SharedProps, TaskItem } from '@/types';

interface TodayProps {
    greetingDate: string;
    summary: {
        overdue: number;
        today: number;
        doneToday: number;
        upcomingWeek: number;
    };
    overdueTasks: TaskItem[];
    todayTasks: TaskItem[];
    doneTodayTasks: TaskItem[];
    timezone: string;
}

export default function Today({
    greetingDate,
    summary,
    overdueTasks,
    todayTasks,
    doneTodayTasks,
    timezone,
}: TodayProps) {
    const { auth } = usePage<SharedProps>().props;
    const [modalOpen, setModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<TaskItem | null>(null);

    const openCreate = () => {
        setEditingTask(null);
        setModalOpen(true);
    };

    const openEdit = (task: TaskItem) => {
        setEditingTask(task);
        setModalOpen(true);
    };

    const todayLocalDate = new Intl.DateTimeFormat('en-CA', { timeZone: timezone }).format(
        new Date()
    );

    const isAllEmpty =
        overdueTasks.length === 0 && todayTasks.length === 0 && doneTodayTasks.length === 0;

    return (
        <AppLayout onQuickAdd={openCreate}>
            <Head title="Hari Ini" />

            {/* Header Sapaan */}
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="text-sm font-bold text-fg-muted capitalize">{greetingDate}</p>
                    <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                        Halo, {auth.user?.name || 'Teman'}!
                    </h1>
                </div>
                <BrutButton tone="yellow" onPress={openCreate} className="hidden sm:inline-flex">
                    <Plus className="h-4 w-4" strokeWidth={3} />
                    Tambah Cepat
                </BrutButton>
            </div>

            {/* 3 Kartu Ringkasan */}
            <div className="mb-7 grid grid-cols-3 gap-3 sm:gap-4">
                <Link href="/tasks?range=overdue" className="block">
                    <BrutCard tone="pink" className="h-full p-3.5 sm:p-4 brut-press">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold uppercase tracking-wide">Terlambat</span>
                            <AlertTriangle className="h-4 w-4 hidden sm:block" />
                        </div>
                        <p className="mt-1 font-display text-2xl sm:text-3xl font-bold">
                            {summary.overdue}
                        </p>
                    </BrutCard>
                </Link>

                <Link href="/tasks?range=today" className="block">
                    <BrutCard tone="yellow" className="h-full p-3.5 sm:p-4 brut-press">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold uppercase tracking-wide">Hari ini</span>
                            <CalendarCheck2 className="h-4 w-4 hidden sm:block" />
                        </div>
                        <p className="mt-1 font-display text-2xl sm:text-3xl font-bold">
                            {summary.today}
                        </p>
                    </BrutCard>
                </Link>

                <BrutCard tone="green" className="h-full p-3.5 sm:p-4">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wide">Selesai</span>
                        <CheckCircle2 className="h-4 w-4 hidden sm:block" />
                    </div>
                    <p className="mt-1 font-display text-2xl sm:text-3xl font-bold">
                        {summary.doneToday}
                    </p>
                </BrutCard>
            </div>

            {isAllEmpty ? (
                <BrutCard className="py-10 text-center space-y-4">
                    <h2 className="font-display text-2xl font-bold">Hari ini masih kosong!</h2>
                    <p className="mx-auto max-w-md text-sm text-fg-muted">
                        Catat satu tugas kecil sekarang supaya kamu bisa fokus dan diingatkan tepat waktu.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-1">
                        <BrutButton tone="yellow" onPress={openCreate}>
                            <Plus className="h-4 w-4" strokeWidth={3} />
                            Tambah tugas pertama
                        </BrutButton>
                        <Link
                            href="/tasks"
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border-[2.5px] border-border-strong bg-surface px-4 py-2 font-display text-sm font-bold shadow-[4px_4px_0_0_var(--shadow-color)] brut-press"
                        >
                            Lihat semua tugas
                        </Link>
                    </div>
                </BrutCard>
            ) : (
                <div className="space-y-7">
                    {overdueTasks.length > 0 && (
                        <section className="space-y-3">
                            <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                                <span className="inline-block h-3 w-3 rounded-[2px] border-2 border-[#0A0A0A] bg-accent-pink" />
                                Terlambat ({overdueTasks.length})
                            </h2>
                            <div className="space-y-2.5">
                                {overdueTasks.map((task) => (
                                    <TaskCard
                                        key={task.id}
                                        task={task}
                                        timezone={timezone}
                                        onEdit={openEdit}
                                    />
                                ))}
                            </div>
                        </section>
                    )}

                    <section className="space-y-3">
                        <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                            <span className="inline-block h-3 w-3 rounded-[2px] border-2 border-[#0A0A0A] bg-accent-yellow" />
                            Tugas Hari Ini ({todayTasks.length})
                        </h2>
                        {todayTasks.length === 0 ? (
                            <p className="rounded-[4px] border-2 border-dashed border-border-strong bg-surface-muted p-4 text-sm text-fg-muted">
                                Tidak ada tugas aktif yang jatuh tempo hari ini. Mantap!
                            </p>
                        ) : (
                            <div className="space-y-2.5">
                                {todayTasks.map((task) => (
                                    <TaskCard
                                        key={task.id}
                                        task={task}
                                        timezone={timezone}
                                        onEdit={openEdit}
                                    />
                                ))}
                            </div>
                        )}
                    </section>

                    {doneTodayTasks.length > 0 && (
                        <section className="space-y-3">
                            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-fg-muted">
                                <span className="inline-block h-3 w-3 rounded-[2px] border-2 border-[#0A0A0A] bg-accent-green" />
                                Selesai Hari Ini ({doneTodayTasks.length})
                            </h2>
                            <div className="space-y-2.5">
                                {doneTodayTasks.map((task) => (
                                    <TaskCard
                                        key={task.id}
                                        task={task}
                                        timezone={timezone}
                                        onEdit={openEdit}
                                    />
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            )}

            {/* Tautan cepat 7 hari ke depan */}
            <div className="mt-8">
                <Link
                    href="/tasks?range=week"
                    className="flex items-center justify-between rounded-[4px] border-[2.5px] border-border-strong bg-surface-muted px-4 py-3 text-sm font-bold shadow-[3px_3px_0_0_var(--shadow-color)] brut-press"
                >
                    <span>
                        Minggu ini: {summary.upcomingWeek} tugas mendatang
                    </span>
                    <ArrowRight className="h-4 w-4" />
                </Link>
            </div>

            <TaskModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                task={editingTask}
                defaultDueDate={editingTask ? undefined : todayLocalDate}
            />
        </AppLayout>
    );
}
