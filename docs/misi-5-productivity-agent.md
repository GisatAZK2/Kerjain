# Misi 5 — AI Productivity Agent (`Productivity System`: Kerjain)

> **Status:** Wajib (memakai agen AI).
> **Tema:** Task tracker pribadi dengan pengingat, setup awal (nama panggilan), login, database, mode terang/gelap, dan PWA.
> **Tautan repositori GitHub:** `[ISI ANDA — URL repo GitHub setelah push]`
> **Jalur akses agen:** `[ISI ANDA — Jalur B: sebutkan agen yang disetujui dosen]`

---

## 1. Lima Kebutuhan Pengguna (ditulis sebelum membuka AI — lihat `PRD.md` §3.2)

| # | Kebutuhan | Implementasi di Kerjain |
|---|---|---|
| K1 | Mencatat aktivitas dengan cepat (≤ 10 detik) | Modal tambah cepat HeroUI v3 (`TaskModal.tsx`), fokus otomatis di judul, Enter menyimpan, toggle selesai 1 klik |
| K2 | Diingatkan sebelum tenggat lewat notifikasi | Tabel `reminders`, scheduler atomik `reminders:dispatch` tiap menit, Web Push + kotak masuk `database` |
| K3 | Melihat tugas hari ini dan minggu ini | Dashboard `/today` (Terlambat, Hari Ini, Selesai), filter `range=today/tomorrow/week/overdue/no_due/custom` berbasis `users.timezone` |
| K4 | Data aman, tidak hilang, lintas perangkat setelah login | Laravel Fortify auth, SQLite/MySQL, `TaskPolicy` isolasi per `user_id`, soft delete & undo |
| K5 | Nyaman di ponsel dan mata (PWA, mode gelap) | `manifest.webmanifest`, `public/sw.js`, halaman offline, ikon 192/512/maskable, tema `system/light/dark` (latar hitam + bayangan kuning) |

---

## 2. Arsitektur & Stack Aktual

- **Backend:** Laravel `13.49.0` (PHP `8.5.12`), Laravel Fortify `1.45.0`, `inertiajs/inertia-laravel` `3.8.0`, `laravel-notification-channels/webpush` `13.0.1` (`minishlink/web-push` `11.0.1`)
- **Frontend:** Inertia.js React `3.12.0`, React `19.3.1`, TypeScript `7.1.2`, Tailwind CSS `4`, HeroUI v3 (`3.2.9`), Vite `8`
- **Database:** SQLite (pengembangan lokal) & mudah dipindah ke MySQL/PostgreSQL
- **Uji otomatis:** Pest `4.7.8` + Laravel Pint

Alur utama: `Browser (React + Inertia) → Laravel Routes/Controllers → TaskPolicy & FormRequest → SQLite/MySQL`, dan untuk pengingat: `Schedule (tiap menit) → reminders:dispatch (claim atomik sent_at) → Queue → TaskReminder (WebPush + Database) → Service Worker push/notificationclick`.

---

## 3. Bukti Pengujian Otomatis yang Sudah Lulus

- **Pest (`php artisan test`):** `20 passed (124 assertions)`
  - `tests/Feature/AuthAndOnboardingTest.php` — redirect tamu, registrasi hash password, tolak email duplikat, redirect `/setup`, login
  - `tests/Feature/TaskManagementTest.php` — CRUD, soft delete & restore, validasi judul kosong, isolasi `TaskPolicy`, toggle nonaktifkan pengingat, akurasi filter zona waktu `Asia/Jakarta` vs `UTC`
  - `tests/Feature/ReminderDispatchTest.php` — kirim tepat sekali (tahan eksekusi ganda), abaikan masa depan, abaikan tugas selesai/terhapus
  - `tests/Feature/SettingsAndPushTest.php` — simpan tema/profil, simpan/hapus langganan push, tes push, hapus akun setelah cek kata sandi
- **Format PHP (`php vendor/bin/pint --test`):** lulus
- **TypeScript (`npm.cmd run typecheck`):** lulus tanpa galat
- **Build produksi (`npm.cmd run build`):** lulus (Vite 8)
- **Scheduler (`php artisan schedule:list`):** `* * * * * php artisan reminders:dispatch` terdaftar

**Yang belum diuji manual (lengkapi dengan screenshot sebelum mengumpulkan):**
- [ ] Audit Lighthouse (PWA Installable & Accessibility)
- [ ] Instalasi PWA nyata di Android/Chrome (dan iOS Layar Utama bila tersedia)
- [ ] Pengiriman Web Push nyata lewat `schedule:work` + `queue:work`
- [ ] Uji mode offline nyata di browser

---

## 4. Log Kesalahan AI & Perbaikannya (6 Kesalahan Nyata — syarat minimal 3)

| # | Kesalahan yang Ditemukan | Di Mana / Bagaimana Ketahuan | Dampak | Diperbaiki Oleh | Perbaikan | Bukti |
|---|---|---|---|---|---|---|
| 1 | `AGENTS.md` bawaan Laravel 13 menimpa `agents.md` proyek | Saat memindahkan hasil `composer create-project` di Windows (case-insensitive) | Panduan proyek asli sempat tergantikan boilerplate Laravel | AI (agen) | Memulihkan isi asli dari konteks baca sebelumnya ke `ai/agents.md` dan root `AGENTS.md` | Commit `8cdb491` |
| 2 | `vite.config.js` bawaan mengalahkan `vite.config.ts` | Output `vite build` pertama hanya memproses 3 modul (`app.js` 0 kB) | Seluruh halaman Inertia gagal render | AI (agen) | Menghapus `vite.config.js` agar `vite.config.ts` (React + Inertia + Tailwind v4) dipakai | Build `4553 modules transformed` |
| 3 | `$this->authorize()` dipanggil di `TaskController` | Pest mengembalikan HTTP 500 `Call to undefined method authorize()` | Toggle, hapus, dan pulihkan tugas gagal total | AI (agen) | Mengganti ke `Gate::authorize(...)` sesuai Laravel 13 | Pest `20/20 passed` |
| 4 | `php artisan webpush:vapid` gagal di Windows (`Unable to create the key`) | Saat generate VAPID keys di Laragon | Tidak bisa membuat kunci Web Push tanpa `OPENSSL_CONF` | AI (agen) | Mengatur `$env:OPENSSL_CONF` ke `extras\ssl\openssl.cnf` PHP Laragon & mendokumentasikan di `README.md` | `VAPID keys set successfully.` |
| 5 | Uji zona waktu `00:30 WIB` saat jam `01:00 WIB` salah asumsi | Pest `TaskManagementTest`: `activeTasks` overdue berisi 2 bukan 1 | Uji gagal karena `00:30 WIB` juga sudah lewat 30 menit | AI (agen) | Memperbaiki skenario uji menjadi `02:30 WIB` (hari sama & belum lewat di WIB) | Pest `20/20 passed` |
| 6 | **Modal `TaskModal` tidak bisa di-scroll dan tombol `X` jatuh ke tengah** | Ditemukan langsung oleh pemilik saat mencoba UI | Pengguna tidak bisa mencapai tombol simpan di layar pendek; header modal tampak rusak | Pemilik (melapor) + AI (memperbaiki) | (a) Menambahkan `flex min-h-0 flex-1 flex-col overflow-hidden` pada `<form>` di dalam `Modal.Dialog` + `max-h-[calc(100dvh-2rem)]` dan `overflow-y-auto` pada `Modal.Body`; (b) override `flex-row justify-between` dan `ml-auto shrink-0` pada tombol `X` karena CSS bawaan HeroUI v3 `.modal__header` memakai `flex-col` | Commit perbaikan modal |

---

## 5. Tabel "Chatbot atau Agen?" (`[ISI ANDA]` — syarat wajib PDF)

Berikan **prompt awal yang sama persis** kepada satu chatbot mode chat biasa (mis. ChatGPT atau Gemini) dan kepada agen AI. Isi berdasarkan hasil percobaan Anda sendiri.

| Yang Diukur | Chatbot | Agen |
|---|---|---|
| Waktu sampai aplikasi berjalan (menit) | `[ISI ANDA]` | `[ISI ANDA]` |
| Jumlah prompt | `[ISI ANDA]` | `[ISI ANDA]` |
| Jumlah error yang ditemukan | `[ISI ANDA]` | `[ISI ANDA — min. 6 tercatat di §4]` |
| Kebutuhan pengguna yang terpenuhi (dari 5) | `[ISI ANDA]` | `[5 / 5 pada uji otomatis; verifikasi manual]` |
| Jumlah campur tangan Anda | `[ISI ANDA]` | `[ISI ANDA]` |
| Tindakan yang dilakukan AI sendiri | Hanya memberi saran teks / potongan kode (tidak bisa menulis file, menjalankan Composer/npm, uji Pest, atau commit Git) | Membuat struktur proyek, menulis kode backend/frontend/PWA, mengaktifkan ekstensi & menjalankan migrasi, menjalankan Pest/Pint/tsc/build, memperbaiki error, membuat commit Git |

**Paragraf pilihan (wajib tulis sendiri):**
> `[ISI ANDA — 1 paragraf: untuk pekerjaan ini, mana yang Anda pilih dan mengapa, berdasarkan angka pada tabel di atas.]`

---

## 6. Satu Fitur yang Diubah Manual Tanpa AI (`[ISI ANDA]` — syarat wajib PDF)

| Item | Isi |
|---|---|
| Fitur yang diubah | `[Contoh: menambah ikon pada PriorityBadge / filter cepat baru / validasi khusus]` |
| Berkas dan baris | `[ISI ANDA — mis. resources/js/components/brut/PriorityBadge.tsx baris ...]` |
| Hash commit | `[ISI ANDA]` |
| Mengapa memilih fitur ini | `[ISI ANDA]` |
| Penjelasan 3 kalimat untuk presentasi kelas | `[ISI ANDA]` |

---

## 7. Ringkasan Persiapan Menjelaskan Kode di Kelas (`ai/agents.md` §8.5)

1. **Alur request tugas:** Form `TaskModal.tsx` (`useForm`) → `POST /tasks` lewat Inertia → `StoreTaskRequest` memvalidasi → `TaskController::store()` mengonversi tenggat ke UTC via `TaskPresenter::parseDueInput()` → menyimpan `Task` & `Reminder` → redirect balik dengan flash → Inertia menyegarkan props.
2. **Isolasi data (`TaskPolicy`):** setiap query dibatasi `$request->user()->tasks()`, `UpdateTaskRequest` memeriksa `$user->can('update', $task)`, dan `toggle/destroy/restore` memanggil `Gate::authorize(...)` sehingga pengguna B selalu mendapat HTTP 403.
3. **Anti-duplikasi pengingat:** `DispatchDueReminders` memakai `UPDATE reminders SET sent_at = ? WHERE id = ? AND sent_at IS NULL`; hanya proses yang berhasil mengubah `1` baris yang mengirim notifikasi.
4. **Service Worker (`public/sw.js`):** event `push` menampilkan notifikasi via `showNotification()`, event `notificationclick` mengarahkan ke `data.url`. Halaman Inertia tidak di-cache agar data tetap segar dan aman.
5. **Mengapa UTC + `users.timezone`:** mencegah salah hitung *"Hari Ini"* dan *"Terlambat"* saat zona waktu server berbeda dengan zona waktu pengguna (mis. `UTC` vs `Asia/Jakarta`).
6. **Keputusan yang diubah/diperbaiki:** `TaskModal` HeroUI v3 harus memakai `flex-row` eksplisit dan wrapper `<form>` yang menjaga rantai `min-h-0 flex-1 flex-col` agar bisa di-scroll dan tombol `X` menempel di tepi kanan.
