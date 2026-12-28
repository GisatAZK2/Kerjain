<?php

namespace App\Console\Commands;

use App\Models\Reminder;
use App\Notifications\TaskReminder;
use App\Services\TaskPresenter;
use Carbon\CarbonImmutable;
use Illuminate\Console\Command;

class DispatchDueReminders extends Command
{
    protected $signature = 'reminders:dispatch';

    protected $description = 'Kirim notifikasi pengingat tugas yang sudah jatuh tempo secara atomik';

    public function handle(): int
    {
        $nowUtc = CarbonImmutable::now('UTC');
        $dispatched = 0;

        Reminder::query()
            ->with(['task', 'user'])
            ->whereNull('sent_at')
            ->where('remind_at', '<=', $nowUtc)
            ->chunkById(100, function ($reminders) use (&$dispatched, $nowUtc): void {
                foreach ($reminders as $reminder) {
                    $task = $reminder->task;
                    $user = $reminder->user;

                    // Lewati jika tugas sudah selesai, terhapus (soft delete), atau pengguna tidak ada.
                    if ($task === null || $user === null || $task->isDone()) {
                        Reminder::whereKey($reminder->id)
                            ->whereNull('sent_at')
                            ->update(['sent_at' => $nowUtc]);

                        continue;
                    }

                    // Claim atomik agar pengingat tidak terkirim dua kali bila scheduler tumpang tindih.
                    $claimed = Reminder::whereKey($reminder->id)
                        ->whereNull('sent_at')
                        ->update(['sent_at' => $nowUtc]);

                    if ($claimed !== 1) {
                        continue;
                    }

                    $tz = TaskPresenter::userTimezone($user);
                    $body = $task->due_at
                        ? 'Tenggat: '.CarbonImmutable::instance($task->due_at)
                            ->setTimezone($tz)
                            ->locale('id')
                            ->translatedFormat($task->due_has_time ? 'd M Y, H:i' : 'd M Y')
                        : 'Waktunya mengerjakan tugas ini.';

                    $user->notify(new TaskReminder(
                        title: $task->title,
                        body: $body,
                        url: '/tasks?task='.$task->id,
                        taskId: $task->id,
                    ));

                    $dispatched++;
                }
            });

        $this->info("Pengingat terkirim: {$dispatched}");

        return self::SUCCESS;
    }
}
