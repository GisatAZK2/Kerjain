<?php

namespace Database\Seeders;

use App\Models\Reminder;
use App\Models\Task;
use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed data tiruan untuk pengembangan lokal (tanpa data pribadi nyata).
     */
    public function run(): void
    {
        $tz = 'Asia/Jakarta';
        $todayLocal = CarbonImmutable::now($tz);

        $user = User::firstOrCreate(
            ['email' => 'dina@example.test'],
            [
                'name' => 'Dina',
                'password' => 'password123',
                'timezone' => $tz,
                'theme' => 'system',
                'onboarded_at' => now('UTC'),
            ],
        );

        if ($user->tasks()->exists()) {
            return;
        }

        $samples = [
            [
                'title' => 'Revisi laporan praktikum basis data',
                'notes' => 'Tambahkan screenshot hasil query JOIN dan indeks.',
                'status' => 'doing',
                'priority' => 'high',
                'due_at' => $todayLocal->setTime(21, 0)->utc(),
                'due_has_time' => true,
                'label' => 'Kuliah',
                'offset' => 60,
            ],
            [
                'title' => 'Beli kertas A4 dan spidol papan',
                'notes' => 'Untuk presentasi kelompok hari Kamis.',
                'status' => 'todo',
                'priority' => 'low',
                'due_at' => $todayLocal->setTime(18, 0)->utc(),
                'due_has_time' => true,
                'label' => 'Pribadi',
                'offset' => 10,
            ],
            [
                'title' => 'Kirim rangkuman materi jaringan komputer',
                'notes' => 'Kumpulkan dalam format PDF ke portal kelas.',
                'status' => 'todo',
                'priority' => 'high',
                'due_at' => $todayLocal->subDay()->setTime(23, 59)->utc(),
                'due_has_time' => true,
                'label' => 'Kuliah',
                'offset' => null,
            ],
            [
                'title' => 'Uji fitur pengingat di ponsel Android',
                'notes' => 'Pastikan izin notifikasi hanya diminta lewat klik tombol.',
                'status' => 'todo',
                'priority' => 'medium',
                'due_at' => $todayLocal->addDay()->setTime(10, 0)->utc(),
                'due_has_time' => true,
                'label' => 'Proyek',
                'offset' => 1440,
            ],
            [
                'title' => 'Rencanakan jadwal belajar minggu depan',
                'notes' => null,
                'status' => 'todo',
                'priority' => 'medium',
                'due_at' => $todayLocal->addDays(4)->startOfDay()->utc(),
                'due_has_time' => false,
                'label' => 'Pribadi',
                'offset' => null,
            ],
            [
                'title' => 'Rapikan catatan kuliah pertemuan 6',
                'notes' => null,
                'status' => 'todo',
                'priority' => 'low',
                'due_at' => null,
                'due_has_time' => false,
                'label' => 'Kuliah',
                'offset' => null,
            ],
            [
                'title' => 'Buat wireframe beranda Kerjain',
                'notes' => 'Selesai lebih awal dari target.',
                'status' => 'done',
                'priority' => 'medium',
                'due_at' => $todayLocal->setTime(9, 0)->utc(),
                'due_has_time' => true,
                'label' => 'Proyek',
                'completed_at' => now('UTC'),
                'offset' => null,
            ],
        ];

        foreach ($samples as $item) {
            $offset = $item['offset'];
            unset($item['offset']);

            $task = Task::create([
                ...$item,
                'user_id' => $user->id,
            ]);

            if ($offset !== null && $task->due_at !== null && $task->status !== 'done') {
                $remindAt = $task->due_at->copy()->subMinutes($offset);
                if ($remindAt->isFuture()) {
                    Reminder::create([
                        'task_id' => $task->id,
                        'user_id' => $user->id,
                        'remind_at' => $remindAt,
                        'offset_minutes' => $offset,
                    ]);
                }
            }
        }
    }
}
