import { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { Plus, RotateCcw, Search } from 'lucide-react';
import { cn } from '@heroui/react';
import { AppLayout } from '@/layouts/app-layout';
import { BrutButton, BrutCard } from '@/components/brut';
import { TaskCard } from '@/components/tasks/TaskCard';
import { TaskModal } from '@/components/tasks/TaskModal';
import type { TaskFilters, TaskItem } from '@/types';

const RANGE_OPTIONS = [
    { value: 'all', label: 'Semua' },
    { value: 'today', label: 'Hari ini' },
    { value: 'tomorrow', label: 'Besok' },
    { value: 'week', label: '7 hari' },
    { value: 'overdue', label: 'Terlambat' },
    { value: 'no_due', label: 'Tanpa tenggat' },
    { value: 'custom', label: 'Kustom' },
];

interface TasksIndexProps {
    activeTasks: TaskItem[];
    completedTasks: TaskItem[];
    filters: TaskFilters;
    highlightTaskId: number | null;
    timezone: string;
}

export default function TasksIndex({
    activeTasks,
    completedTasks,
    filters,
    highlightTaskId,
    timezone,
}: TasksIndexProps) {
    const [modalOpen, setModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<TaskItem | null>(null);
    const [searchText, setSearchText] = useState(filters.q);

    const applyFilters = (partial: Partial<TaskFilters>) => {
        const next = { ...filters, ...partial };
        const cleanParams: Record<string, string> = {};
        Object.entries(next).forEach(([k, v]) => {
            if (v && !(k === 'range' && v === 'all') && !(k === 'sort' && v === 'due')) {
                cleanParams[k] = v;
            }
        });
        router.get('/tasks', cleanParams, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        applyFilters({ q: searchText });
    };

    const resetFilters = () => {
        setSearchText('');
        router.get('/tasks', {}, { preserveState: true, replace: true });
    };

    const openCreate = () => {
        setEditingTask(null);
        setModalOpen(true);
    };

    const openEdit = (task: TaskItem) => {
        setEditingTask(task);
        setModalOpen(true);
    };

    return (
        <AppLayout onQuickAdd={openCreate}>
            <Head title="Semua Tugas" />

            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="font-display text-3xl font-bold tracking-tight">Semua Tugas</h1>
                    <p className="text-sm text-fg-muted">
                        Saring berdasarkan tanggal, status, prioritas, atau kata kunci.
                    </p>
                </div>
                <BrutButton tone="yellow" onPress={openCreate} className="hidden sm:inline-flex">
                    <Plus className="h-4 w-4" strokeWidth={3} />
                    Tambah Tugas
                </BrutButton>
            </div>

            {/* Filter Panel */}
            <BrutCard className="mb-6 space-y-4 p-4">
                {/* Filter Tanggal Chips */}
                <div className="flex flex-wrap gap-2">
                    {RANGE_OPTIONS.map((opt) => {
                        const active = filters.range === opt.value;
                        return (
                            <button
                                key={opt.value}
                                type="button"
                                onClick={() => applyFilters({ range: opt.value })}
                                className={cn(
                                    'cursor-pointer rounded-[4px] border-2 border-border-strong px-3 py-1.5 text-xs font-bold transition-colors',
                                    active
                                        ? 'bg-accent-yellow text-[#0A0A0A] shadow-[2px_2px_0_0_var(--shadow-color)]'
                                        : 'bg-surface text-fg hover:bg-surface-muted'
                                )}
                            >
                                {opt.label}
                            </button>
                        );
                    })}
                </div>

                {filters.range === 'custom' && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                            <label htmlFor="filter-from" className="mb-1 block text-xs font-bold">
                                Dari tanggal
                            </label>
                            <input
                                id="filter-from"
                                type="date"
                                value={filters.from}
                                onChange={(e) => applyFilters({ from: e.target.value })}
                                className="brut-input"
                            />
                        </div>
                        <div>
                            <label htmlFor="filter-to" className="mb-1 block text-xs font-bold">
                                Sampai tanggal
                            </label>
                            <input
                                id="filter-to"
                                type="date"
                                value={filters.to}
                                onChange={(e) => applyFilters({ to: e.target.value })}
                                className="brut-input"
                            />
                        </div>
                    </div>
                )}

                {/* Cari + Status + Prioritas + Urutan */}
                <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
                    <form onSubmit={handleSearchSubmit} className="relative md:col-span-5">
                        <input
                            type="search"
                            aria-label="Cari tugas"
                            placeholder="Cari judul, catatan, label..."
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            className="brut-input pr-11"
                        />
                        <button
                            type="submit"
                            aria-label="Jalankan pencarian"
                            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[4px] border-2 border-[#0A0A0A] bg-accent-yellow text-[#0A0A0A]"
                        >
                            <Search className="h-4 w-4" />
                        </button>
                    </form>

                    <div className="md:col-span-2">
                        <select
                            aria-label="Filter status"
                            value={filters.status}
                            onChange={(e) => applyFilters({ status: e.target.value })}
                            className="brut-input"
                        >
                            <option value="">Semua status</option>
                            <option value="todo">Belum</option>
                            <option value="doing">Dikerjakan</option>
                            <option value="done">Selesai</option>
                        </select>
                    </div>

                    <div className="md:col-span-2">
                        <select
                            aria-label="Filter prioritas"
                            value={filters.priority}
                            onChange={(e) => applyFilters({ priority: e.target.value })}
                            className="brut-input"
                        >
                            <option value="">Semua prioritas</option>
                            <option value="high">Tinggi</option>
                            <option value="medium">Sedang</option>
                            <option value="low">Rendah</option>
                        </select>
                    </div>

                    <div className="flex gap-2 md:col-span-3">
                        <select
                            aria-label="Urutkan tugas"
                            value={filters.sort}
                            onChange={(e) => applyFilters({ sort: e.target.value })}
                            className="brut-input"
                        >
                            <option value="due">Tenggat terdekat</option>
                            <option value="priority">Prioritas</option>
                            <option value="newest">Terbaru</option>
                        </select>
                        <button
                            type="button"
                            onClick={resetFilters}
                            aria-label="Reset filter"
                            title="Reset filter"
                            className="flex min-h-[44px] w-11 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border-2 border-border-strong bg-surface-muted"
                        >
                            <RotateCcw className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </BrutCard>

            {/* Daftar Tugas Aktif */}
            <section className="space-y-3">
                <h2 className="font-display text-lg font-bold">
                    Aktif ({activeTasks.length})
                </h2>

                {activeTasks.length === 0 ? (
                    <BrutCard tone="muted" className="py-8 text-center space-y-3">
                        <p className="font-display text-lg font-bold">Tidak ada tugas yang cocok</p>
                        <p className="text-sm text-fg-muted">
                            Ubah filter di atas atau tambah tugas baru.
                        </p>
                        <div className="flex justify-center gap-2">
                            <BrutButton tone="yellow" onPress={openCreate}>
                                <Plus className="h-4 w-4" strokeWidth={3} />
                                Tambah Tugas
                            </BrutButton>
                        </div>
                    </BrutCard>
                ) : (
                    <div className="space-y-2.5">
                        {activeTasks.map((task) => (
                            <TaskCard
                                key={task.id}
                                task={task}
                                timezone={timezone}
                                onEdit={openEdit}
                                highlighted={highlightTaskId === task.id}
                            />
                        ))}
                    </div>
                )}
            </section>

            {/* Daftar Tugas Selesai */}
            {completedTasks.length > 0 && (
                <section className="mt-8 space-y-3">
                    <h2 className="font-display text-lg font-bold text-fg-muted">
                        Selesai ({completedTasks.length})
                    </h2>
                    <div className="space-y-2.5">
                        {completedTasks.map((task) => (
                            <TaskCard
                                key={task.id}
                                task={task}
                                timezone={timezone}
                                onEdit={openEdit}
                                highlighted={highlightTaskId === task.id}
                            />
                        ))}
                    </div>
                </section>
            )}

            <TaskModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                task={editingTask}
            />
        </AppLayout>
    );
}
