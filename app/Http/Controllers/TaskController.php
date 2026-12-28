<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Models\Task;
use App\Services\TaskPresenter;
use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class TaskController extends Controller
{
    public function today(Request $request): Response
    {
        $user = $request->user();
        $tz = TaskPresenter::userTimezone($user);
        $nowLocal = CarbonImmutable::now($tz);
        $startOfTodayUtc = $nowLocal->startOfDay()->utc();
        $endOfTodayUtc = $nowLocal->endOfDay()->utc();

        $allTodayCandidates = $user->tasks()
            ->with('reminders')
            ->where(function (Builder $q) use ($startOfTodayUtc, $endOfTodayUtc) {
                $q->whereBetween('due_at', [$startOfTodayUtc, $endOfTodayUtc])
                    ->orWhere(function (Builder $sub) use ($startOfTodayUtc) {
                        $sub->where('status', '!=', 'done')
                            ->whereNotNull('due_at')
                            ->where('due_at', '<', $startOfTodayUtc);
                    })
                    ->orWhereBetween('completed_at', [$startOfTodayUtc, $endOfTodayUtc]);
            })
            ->orderByRaw('due_at IS NULL, due_at ASC')
            ->get();

        $overdue = [];
        $todayTasks = [];
        $doneToday = [];

        foreach ($allTodayCandidates as $task) {
            $presented = TaskPresenter::present($task, $tz);
            $completedLocal = $task->completed_at
                ? CarbonImmutable::instance($task->completed_at)->setTimezone($tz)
                : null;
            $dueLocal = $task->due_at
                ? CarbonImmutable::instance($task->due_at)->setTimezone($tz)
                : null;

            if ($task->isDone()) {
                if (
                    ($completedLocal && $completedLocal->isSameDay($nowLocal))
                    || ($dueLocal && $dueLocal->isSameDay($nowLocal))
                ) {
                    $doneToday[] = $presented;
                }
            } elseif ($presented['is_overdue']) {
                $overdue[] = $presented;
            } elseif ($dueLocal && $dueLocal->isSameDay($nowLocal)) {
                $todayTasks[] = $presented;
            }
        }

        // Ambil juga beberapa tugas tanpa tenggat atau mendatang bila kosong agar halaman terasa hidup
        $upcomingCount = $user->tasks()
            ->where('status', '!=', 'done')
            ->where('due_at', '>', $endOfTodayUtc)
            ->where('due_at', '<=', $nowLocal->addDays(7)->endOfDay()->utc())
            ->count();

        return Inertia::render('today', [
            'greetingDate' => $nowLocal->locale('id')->translatedFormat('l, d F Y'),
            'summary' => [
                'overdue' => count($overdue),
                'today' => count($todayTasks),
                'doneToday' => count($doneToday),
                'upcomingWeek' => $upcomingCount,
            ],
            'overdueTasks' => $overdue,
            'todayTasks' => $todayTasks,
            'doneTodayTasks' => $doneToday,
            'timezone' => $tz,
        ]);
    }

    public function index(Request $request): Response
    {
        $user = $request->user();
        $tz = TaskPresenter::userTimezone($user);
        $nowLocal = CarbonImmutable::now($tz);

        $range = (string) $request->query('range', 'all');
        $status = (string) $request->query('status', '');
        $priority = (string) $request->query('priority', '');
        $q = trim((string) $request->query('q', ''));
        $sort = (string) $request->query('sort', 'due');
        $from = (string) $request->query('from', '');
        $to = (string) $request->query('to', '');
        $highlight = $request->query('task') ? (int) $request->query('task') : null;

        $query = $user->tasks()->with('reminders');

        match ($range) {
            'today' => $query->whereBetween('due_at', [
                $nowLocal->startOfDay()->utc(),
                $nowLocal->endOfDay()->utc(),
            ]),
            'tomorrow' => $query->whereBetween('due_at', [
                $nowLocal->addDay()->startOfDay()->utc(),
                $nowLocal->addDay()->endOfDay()->utc(),
            ]),
            'week' => $query->whereBetween('due_at', [
                $nowLocal->startOfDay()->utc(),
                $nowLocal->addDays(6)->endOfDay()->utc(),
            ]),
            'overdue' => $query
                ->where('status', '!=', 'done')
                ->whereNotNull('due_at')
                ->where('due_at', '<', $nowLocal->utc()),
            'no_due' => $query->whereNull('due_at'),
            'custom' => $this->applyCustomRange($query, $from, $to, $tz),
            default => null,
        };

        if (in_array($status, Task::STATUSES, true)) {
            $query->where('status', $status);
        }

        if (in_array($priority, Task::PRIORITIES, true)) {
            $query->where('priority', $priority);
        }

        if ($q !== '') {
            $like = '%'.$q.'%';
            $query->where(function (Builder $sub) use ($like) {
                $sub->where('title', 'like', $like)
                    ->orWhere('notes', 'like', $like)
                    ->orWhere('label', 'like', $like);
            });
        }

        match ($sort) {
            'priority' => $query->orderByRaw("CASE priority WHEN 'high' THEN 1 WHEN 'medium' THEN 2 ELSE 3 END")->orderByRaw('due_at IS NULL, due_at ASC'),
            'newest' => $query->orderByDesc('created_at'),
            default => $query->orderByRaw('due_at IS NULL, due_at ASC')->orderByDesc('created_at'),
        };

        $tasks = $query->get();

        // Filter akurat untuk overdue pada tugas tanpa jam (dianggap terlambat hanya setelah akhir hari lokal).
        $presented = $tasks
            ->map(fn (Task $task) => TaskPresenter::present($task, $tz))
            ->when($range === 'overdue', fn ($col) => $col->filter(fn (array $item) => $item['is_overdue'] === true))
            ->values();

        $activeTasks = $presented->where('status', '!=', 'done')->values()->all();
        $completedTasks = $presented->where('status', 'done')->values()->all();

        $labels = $user->tasks()
            ->whereNotNull('label')
            ->where('label', '!=', '')
            ->distinct()
            ->pluck('label')
            ->values()
            ->all();

        return Inertia::render('tasks/index', [
            'activeTasks' => $activeTasks,
            'completedTasks' => $completedTasks,
            'labels' => $labels,
            'filters' => [
                'range' => $range,
                'status' => $status,
                'priority' => $priority,
                'q' => $q,
                'sort' => $sort,
                'from' => $from,
                'to' => $to,
            ],
            'highlightTaskId' => $highlight,
            'timezone' => $tz,
        ]);
    }

    public function store(StoreTaskRequest $request): RedirectResponse
    {
        $user = $request->user();
        $tz = TaskPresenter::userTimezone($user);
        $data = $request->validated();

        $due = TaskPresenter::parseDueInput(
            $data['due_date'] ?? null,
            $data['due_time'] ?? null,
            $tz,
        );

        $status = $data['status'] ?? 'todo';

        $task = $user->tasks()->create([
            'title' => trim((string) $data['title']),
            'notes' => isset($data['notes']) && trim((string) $data['notes']) !== '' ? trim((string) $data['notes']) : null,
            'status' => $status,
            'priority' => $data['priority'] ?? 'medium',
            'label' => isset($data['label']) && trim((string) $data['label']) !== '' ? trim((string) $data['label']) : null,
            'due_at' => $due['due_at'],
            'due_has_time' => $due['due_has_time'],
            'completed_at' => $status === 'done' ? now('UTC') : null,
        ]);

        TaskPresenter::syncReminders(
            $task,
            $user,
            $data['reminder_offsets'] ?? [],
            $data['custom_remind_at'] ?? null,
            $tz,
        );

        return back()->with('success', 'Tugas berhasil ditambahkan.');
    }

    public function update(UpdateTaskRequest $request, Task $task): RedirectResponse
    {
        $user = $request->user();
        $tz = TaskPresenter::userTimezone($user);
        $data = $request->validated();

        $updates = [];

        if (array_key_exists('title', $data)) {
            $updates['title'] = trim((string) $data['title']);
        }
        if (array_key_exists('notes', $data)) {
            $updates['notes'] = isset($data['notes']) && trim((string) $data['notes']) !== '' ? trim((string) $data['notes']) : null;
        }
        if (array_key_exists('priority', $data)) {
            $updates['priority'] = $data['priority'];
        }
        if (array_key_exists('label', $data)) {
            $updates['label'] = isset($data['label']) && trim((string) $data['label']) !== '' ? trim((string) $data['label']) : null;
        }
        if (array_key_exists('status', $data)) {
            $updates['status'] = $data['status'];
            $updates['completed_at'] = $data['status'] === 'done'
                ? ($task->completed_at ?? now('UTC'))
                : null;
        }

        $dueChanged = array_key_exists('due_date', $data) || array_key_exists('due_time', $data);
        if ($dueChanged) {
            $existingLocal = $task->due_at
                ? CarbonImmutable::instance($task->due_at)->setTimezone($tz)
                : null;

            $dueDate = array_key_exists('due_date', $data)
                ? $data['due_date']
                : $existingLocal?->format('Y-m-d');
            $dueTime = array_key_exists('due_time', $data)
                ? $data['due_time']
                : ($task->due_has_time ? $existingLocal?->format('H:i') : null);

            $due = TaskPresenter::parseDueInput($dueDate, $dueTime, $tz);
            $updates['due_at'] = $due['due_at'];
            $updates['due_has_time'] = $due['due_has_time'];
        }

        $task->update($updates);

        if ($task->isDone()) {
            $task->reminders()->whereNull('sent_at')->delete();
        } elseif (array_key_exists('reminder_offsets', $data) || array_key_exists('custom_remind_at', $data)) {
            TaskPresenter::syncReminders(
                $task,
                $user,
                $data['reminder_offsets'] ?? [],
                $data['custom_remind_at'] ?? null,
                $tz,
            );
        } elseif ($dueChanged) {
            TaskPresenter::rescheduleOffsetReminders($task, $tz);
        }

        return back()->with('success', 'Tugas diperbarui.');
    }

    public function toggle(Request $request, Task $task): RedirectResponse
    {
        Gate::authorize('update', $task);

        if ($task->isDone()) {
            $task->update([
                'status' => 'todo',
                'completed_at' => null,
            ]);
            $message = 'Tugas dikembalikan ke daftar aktif.';
        } else {
            $task->update([
                'status' => 'done',
                'completed_at' => now('UTC'),
            ]);
            // Nonaktifkan pengingat yang belum terkirim untuk tugas yang sudah selesai (FR-04).
            $task->reminders()->whereNull('sent_at')->delete();
            $message = 'Tugas ditandai selesai.';
        }

        return back()->with('success', $message);
    }

    public function destroy(Request $request, Task $task): RedirectResponse
    {
        Gate::authorize('delete', $task);

        // Hapus pengingat yang belum terkirim agar tidak ikut terkirim saat tugas di tong sampah.
        $task->reminders()->whereNull('sent_at')->delete();
        $taskId = $task->id;
        $task->delete();

        return back()
            ->with('success', 'Tugas dihapus.')
            ->with('undo_task_id', $taskId);
    }

    public function restore(Request $request, int $id): RedirectResponse
    {
        $task = Task::onlyTrashed()->findOrFail($id);
        Gate::authorize('restore', $task);

        $task->restore();

        return back()->with('success', 'Tugas dipulihkan.');
    }

    /**
     * @param  Builder<Task>  $query
     */
    private function applyCustomRange(Builder $query, string $from, string $to, string $tz): void
    {
        if (preg_match('/^\d{4}-\d{2}-\d{2}$/', $from) === 1) {
            $start = CarbonImmutable::createFromFormat('Y-m-d H:i:s', $from.' 00:00:00', $tz);
            if ($start) {
                $query->where('due_at', '>=', $start->utc());
            }
        }
        if (preg_match('/^\d{4}-\d{2}-\d{2}$/', $to) === 1) {
            $end = CarbonImmutable::createFromFormat('Y-m-d H:i:s', $to.' 23:59:59', $tz);
            if ($end) {
                $query->where('due_at', '<=', $end->utc());
            }
        }
    }
}
