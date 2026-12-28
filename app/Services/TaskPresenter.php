<?php

namespace App\Services;

use App\Models\Reminder;
use App\Models\Task;
use App\Models\User;
use Carbon\CarbonImmutable;

class TaskPresenter
{
    /**
     * Zona waktu pengguna yang valid (fallback ke UTC jika kosong/tidak sah).
     */
    public static function userTimezone(User $user): string
    {
        $tz = $user->timezone ?: 'UTC';

        return in_array($tz, timezone_identifiers_list(), true) ? $tz : 'UTC';
    }

    /**
     * Ubah input tanggal + jam opsional dari zona waktu pengguna menjadi UTC.
     *
     * @return array{due_at: ?CarbonImmutable, due_has_time: bool}
     */
    public static function parseDueInput(?string $dueDate, ?string $dueTime, string $timezone): array
    {
        if (! filled($dueDate)) {
            return ['due_at' => null, 'due_has_time' => false];
        }

        if (filled($dueTime)) {
            $local = CarbonImmutable::createFromFormat('Y-m-d H:i', $dueDate.' '.$dueTime, $timezone);

            return [
                'due_at' => $local?->utc(),
                'due_has_time' => true,
            ];
        }

        // Tanggal saja: simpan tengah hari lokal? Tidak — simpan awal hari (00:00) lokal agar batas hari tepat,
        // sedangkan pengingat default memakai pukul 08:00 waktu pengguna sesuai PRD FR-06.
        $local = CarbonImmutable::createFromFormat('Y-m-d H:i:s', $dueDate.' 00:00:00', $timezone);

        return [
            'due_at' => $local?->utc(),
            'due_has_time' => false,
        ];
    }

    /**
     * Sinkronisasi ulang pengingat berbasis offset maupun kustom pada tugas.
     *
     * @param  array<int, int|string>  $offsets
     */
    public static function syncReminders(
        Task $task,
        User $user,
        array $offsets,
        ?string $customRemindAtLocal,
        string $timezone,
    ): void {
        // Jangan ubah pengingat yang sudah terkirim; hapus yang belum terkirim lalu buat ulang sesuai input.
        $task->reminders()->whereNull('sent_at')->delete();

        if ($task->isDone()) {
            return;
        }

        $nowUtc = CarbonImmutable::now('UTC');
        $seen = [];

        if ($task->due_at !== null) {
            $baseUtc = $task->due_has_time
                ? CarbonImmutable::instance($task->due_at)->utc()
                : CarbonImmutable::instance($task->due_at)->setTimezone($timezone)->setTime(8, 0)->utc();

            foreach ($offsets as $rawOffset) {
                if (! is_numeric($rawOffset)) {
                    continue;
                }
                $offset = (int) $rawOffset;
                $remindAt = $baseUtc->subMinutes($offset);
                $key = 'offset:'.$offset;

                if (isset($seen[$key]) || $remindAt->lessThanOrEqualTo($nowUtc)) {
                    continue;
                }
                $seen[$key] = true;

                Reminder::create([
                    'task_id' => $task->id,
                    'user_id' => $user->id,
                    'remind_at' => $remindAt,
                    'offset_minutes' => $offset,
                ]);
            }
        }

        if (filled($customRemindAtLocal)) {
            $customUtc = CarbonImmutable::parse($customRemindAtLocal, $timezone)->utc();
            if ($customUtc->greaterThan($nowUtc)) {
                Reminder::create([
                    'task_id' => $task->id,
                    'user_id' => $user->id,
                    'remind_at' => $customUtc,
                    'offset_minutes' => null,
                ]);
            }
        }
    }

    /**
     * Saat tenggat berubah tanpa menyertakan ulang daftar pengingat, geser pengingat offset yang belum terkirim.
     */
    public static function rescheduleOffsetReminders(Task $task, string $timezone): void
    {
        if ($task->due_at === null) {
            $task->reminders()->whereNull('sent_at')->whereNotNull('offset_minutes')->delete();

            return;
        }

        $baseUtc = $task->due_has_time
            ? CarbonImmutable::instance($task->due_at)->utc()
            : CarbonImmutable::instance($task->due_at)->setTimezone($timezone)->setTime(8, 0)->utc();

        $reminders = $task->reminders()
            ->whereNull('sent_at')
            ->whereNotNull('offset_minutes')
            ->get();

        foreach ($reminders as $reminder) {
            $newTime = $baseUtc->subMinutes((int) $reminder->offset_minutes);
            $reminder->update(['remind_at' => $newTime]);
        }
    }

    /**
     * Serialisasi tugas untuk Inertia props dalam zona waktu pengguna.
     *
     * @return array<string, mixed>
     */
    public static function present(Task $task, string $timezone): array
    {
        $nowLocal = CarbonImmutable::now($timezone);
        $dueLocal = $task->due_at
            ? CarbonImmutable::instance($task->due_at)->setTimezone($timezone)
            : null;

        $isOverdue = false;
        if ($dueLocal !== null && ! $task->isDone()) {
            $isOverdue = $task->due_has_time
                ? $dueLocal->lessThan($nowLocal)
                : $dueLocal->endOfDay()->lessThan($nowLocal);
        }

        $pendingReminders = $task->relationLoaded('reminders')
            ? $task->reminders->whereNull('sent_at')->values()
            : collect();

        return [
            'id' => $task->id,
            'title' => $task->title,
            'notes' => $task->notes,
            'status' => $task->status,
            'priority' => $task->priority,
            'label' => $task->label,
            'due_at' => $task->due_at?->toIso8601String(),
            'due_date' => $dueLocal?->format('Y-m-d'),
            'due_time' => $task->due_has_time ? $dueLocal?->format('H:i') : null,
            'due_has_time' => $task->due_has_time,
            'is_overdue' => $isOverdue,
            'completed_at' => $task->completed_at?->toIso8601String(),
            'reminders' => $pendingReminders->map(fn (Reminder $r) => [
                'id' => $r->id,
                'remind_at' => $r->remind_at->toIso8601String(),
                'remind_local' => CarbonImmutable::instance($r->remind_at)->setTimezone($timezone)->format('Y-m-d\TH:i'),
                'offset_minutes' => $r->offset_minutes,
            ])->all(),
            'created_at' => $task->created_at?->toIso8601String(),
        ];
    }
}
