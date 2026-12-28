# PRD — Kerjain: Task Tracker Pribadi dengan Pengingat (PWA)

> **Judul kerja:** "Kerjain" (boleh diganti). **Versi:** 0.1 (draft) · **Tanggal:** 28 Des 2026
> **Konteks:** Tugas individu POLMIND "Eksplorasi AI Agent dengan Muse atau AI Agent lain" — Misi 5 (AI Productivity Agent).
> **Dokumen pendamping:** `ANALISIS.md` (riset & keputusan), `ai/agents.md` (aturan kerja agen AI dan playbook misi).
> **Catatan kejujuran:** draf dokumen ini disusun dengan bantuan Claude (Anthropic). Pemilik proyek wajib membaca, mengoreksi, dan menyebutkan penggunaan alat AI ini di laporan.

---

## 1. Ringkasan

Kerjain adalah aplikasi web progresif (PWA) untuk **mencatat aktivitas pribadi** dan **diingatkan** tepat waktu. Pengguna mendaftar, melewati *setup awal* (mengisi nama panggilan), mencatat tugas beserta tenggat, lalu menerima notifikasi pengingat di ponsel atau laptop. Data tersimpan di database dan dapat diakses setelah login dari perangkat mana pun.

Identitas visual: **neobrutalism** (border tebal, bayangan keras, warna solid) dengan **mode terang** dan **mode gelap berlatar hitam**, disusun dengan komponen dan pola layout **HeroUI**.

### 1.1 Masalah
Mahasiswa dan pekerja muda mencatat tugas di chat, kertas, atau catatan ponsel yang tidak punya tenggat dan pengingat. Aplikasi pengelola tugas yang sudah ada (lihat `ANALISIS.md` §3) kuat, tetapi pengingat lanjutan dan fitur AI sering berada di paket berbayar, dan tampilannya seragam.

### 1.2 Solusi singkat
Satu aplikasi kecil yang fokus pada tiga hal: **catat cepat → lihat apa yang harus dikerjakan hari ini → diingatkan**, dengan data milik pengguna sendiri dan tampilan yang punya karakter.

---

## 2. Tujuan, non-tujuan, dan ukuran keberhasilan

### 2.1 Tujuan
1. Menghasilkan task tracker yang **bisa dijalankan** dan diuji (syarat Misi 5), tersimpan di repositori GitHub.
2. Memenuhi **5 kebutuhan pengguna** (§3.2) seluruhnya.
3. Menyediakan bukti kerja: log prompt, screenshot, ≥3 kesalahan AI beserta perbaikan, dan **1 fitur yang diubah sendiri tanpa AI**.
4. Dapat dijelaskan langsung oleh pemilik di kelas (kode dan keputusan).

### 2.2 Non-tujuan (versi 1)
- Kolaborasi multi-pengguna, berbagi daftar, atau tim.
- Aplikasi native (iOS/Android) dan toko aplikasi.
- Integrasi kalender, email, atau penyimpanan pribadi (PDF tugas menyatakan koneksi ini tidak diwajibkan; lihat aturan keamanan §8.8).
- Pembayaran, langganan, atau fitur berbayar apa pun.
- Fitur AI di dalam aplikasi (masuk Fase 2, §4.2).

### 2.3 Ukuran keberhasilan (target proyek)

| Ukuran | Target | Cara uji |
|---|---|---|
| Kebutuhan pengguna terpenuhi | 5 dari 5 | Checklist §3.2 dicentang dengan bukti |
| Fitur wajib lulus uji | 100% FR berprioritas *Must* | Pest feature test + uji manual |
| Ketepatan pengingat | Notifikasi tiba ≤ 2 menit dari `remind_at` pada 10 dari 10 uji | Uji manual di Android/Chrome dan desktop |
| Installable sebagai PWA | Lulus audit "Installable" di Lighthouse/DevTools | DevTools → Application → Manifest |
| Aksesibilitas | Skor Lighthouse Accessibility ≥ 90; kontras teks ≥ 4.5:1 | Lighthouse + pemeriksaan kontras |
| Waktu ke tugas pertama | ≤ 60 detik dari registrasi | Uji manual dengan stopwatch |
| Data bertahan | Tugas tetap ada setelah muat ulang, logout-login, dan ganti perangkat | Uji manual |

---

## 3. Pengguna dan kebutuhan

### 3.1 Persona utama
**Dina, mahasiswa semester 3.** Mencatat tugas kuliah, jadwal praktikum, dan urusan pribadi. Memakai ponsel Android dan laptop. Sering lupa tenggat kecil. Ingin alat yang cepat dan tidak ribet.

> Persona ini draf. Wawancarai minimal satu calon pengguna nyata (atau diri sendiri, dicatat sebagai sumber) dan sesuaikan.

### 3.2 Lima kebutuhan pengguna (draf — konfirmasi sebelum membuka AI)

| # | Kebutuhan | Dipenuhi oleh |
|---|---|---|
| K1 | Mencatat aktivitas dengan cepat (≤ 10 detik per tugas) | FR-03, FR-04 |
| K2 | Diingatkan sebelum tenggat lewat notifikasi | FR-06, FR-07, FR-08 |
| K3 | Melihat apa yang harus dikerjakan hari ini dan minggu ini | FR-05, FR-10 |
| K4 | Data aman dan tidak hilang, bisa diakses lintas perangkat setelah login | FR-01, FR-02, database |
| K5 | Nyaman dipakai di ponsel dan di mata (terpasang seperti aplikasi, mode gelap) | FR-11, FR-12 |

### 3.3 Cerita pengguna utama
- Sebagai pengguna baru, saya ingin mengisi nama panggilan sekali di awal agar aplikasi menyapa saya.
- Sebagai pengguna, saya ingin menambah tugas dengan tenggat dan pengingat dalam satu formulir singkat.
- Sebagai pengguna, saya ingin satu ketukan untuk menandai tugas selesai.
- Sebagai pengguna, saya ingin menyaring tugas menurut tanggal (hari ini, besok, 7 hari, terlambat).
- Sebagai pengguna, saya ingin diminta izin notifikasi dengan jelas, dan bisa mencabutnya kapan saja.
- Sebagai pengguna, saya ingin memasang aplikasi ke layar utama dan tetap bisa membukanya saat sinyal buruk.
- Sebagai pengguna, saya ingin memilih tema terang atau gelap.

---

## 4. Lingkup

### 4.1 MVP (Fase 1)
FR-01 s.d. FR-13 (lihat §5).

### 4.2 Fase 2 (opsional, setelah MVP stabil)
- FR-15 *Quick-add* bahasa natural dengan agen AI (Laravel AI SDK), selalu dengan konfirmasi pengguna sebelum menyimpan.
- FR-16 Tugas berulang.
- Antrian tulis offline (sinkron saat online).
- Ekspor data (FR-14).

### 4.3 Di luar lingkup
Lihat §2.2.

---

## 5. Kebutuhan fungsional

Prioritas memakai MoSCoW: **M**ust, **S**hould, **C**ould.

### FR-01 Registrasi dan login — M
- Registrasi dengan email dan kata sandi; login; logout; sesi tetap ("ingat saya").
- Reset kata sandi lewat email — S (butuh konfigurasi mail; boleh memakai driver `log` saat pengembangan).
- Pembatasan percobaan login (rate limit).
- **Acceptance:** pengguna tak terautentikasi yang membuka halaman aplikasi diarahkan ke login; kata sandi tersimpan ter-hash; email duplikat ditolak dengan pesan jelas.

### FR-02 Setup awal (onboarding) — M
- Setelah registrasi/login pertama, pengguna diarahkan ke halaman **Setup Awal** sampai selesai.
- Isian: **nama panggilan** (wajib, 2–40 karakter), **zona waktu** (terdeteksi otomatis dari browser, dapat diubah).
- Langkah opsional pada akhir setup: ajakan mengaktifkan notifikasi (bisa dilewati).
- Hasil disimpan ke database (`users.name`, `users.timezone`, `users.onboarded_at`).
- **Acceptance:** pengguna yang `onboarded_at` kosong tidak bisa membuka dashboard; setelah setup, dashboard menyapa dengan nama panggilan; setup tidak muncul lagi di login berikutnya.

### FR-03 Kelola tugas (CRUD) — M
- Bidang: judul (wajib, ≤120 karakter), catatan (opsional), tenggat (tanggal; jam opsional), prioritas (rendah/sedang/tinggi), label (teks pendek, opsional).
- Tambah cepat lewat formulir singkat (modal HeroUI) dengan fokus otomatis di judul; Enter menyimpan.
- Ubah dan hapus. Hapus memberi **undo** beberapa detik (soft delete).
- **Acceptance:** tugas milik pengguna A tidak terlihat atau terubah oleh pengguna B (uji policy); validasi menolak judul kosong; semua perubahan tetap ada setelah muat ulang.

### FR-04 Status dan tandai selesai — M
- Status: `todo`, `doing`, `done`. Satu ketukan pada kotak centang menandai selesai dan mengisi `completed_at`; ketukan lagi membatalkan.
- Tugas selesai ditampilkan dicoret dan dipisah dari yang aktif.
- **Acceptance:** menandai selesai menghapus/menonaktifkan pengingat yang belum terkirim untuk tugas itu.

### FR-05 Saring dan cari — M
- Filter tanggal: **Hari ini, Besok, 7 hari ke depan, Terlambat, Tanpa tenggat, Rentang kustom**.
- Filter status dan prioritas; pencarian teks pada judul/catatan.
- Urutan: tenggat terdekat (default), prioritas, terbaru.
- Filter tersimpan di query string sehingga bertahan setelah muat ulang dan dapat dijadikan tautan.
- **Acceptance:** "Hari ini" dihitung pada zona waktu pengguna, bukan zona server (uji dengan tugas bertenggat 23:30 dan 00:30).

### FR-06 Pengingat per tugas — M
- Setiap tugas boleh punya 0..n pengingat: preset (*saat tenggat*, *10 menit*, *1 jam*, *1 hari sebelumnya*) atau waktu kustom.
- Waktu pengingat harus di masa depan saat dibuat; disimpan UTC.
- Untuk tugas bertenggat tanggal saja (tanpa jam), pengingat default pukul 08:00 waktu pengguna pada hari tenggat (dapat diubah).
- **Acceptance:** mengubah tenggat memperbarui pengingat berbasis offset; menghapus tugas menghapus pengingatnya.

### FR-07 Izin notifikasi dan langganan push — M
- Alur dua langkah: (1) penjelasan ramah di halaman Pengaturan → Notifikasi; (2) tombol **"Aktifkan notifikasi"** yang memanggil `Notification.requestPermission()` dan `pushManager.subscribe()` **langsung dari event klik** (syarat Safari).
- Status ditampilkan: *belum diminta / diizinkan / ditolak / tidak didukung*. Bila ditolak, tampilkan cara membukanya lagi di pengaturan browser.
- Tombol **"Kirim notifikasi tes"** dan **"Matikan notifikasi"** (hapus langganan di server).
- **Panduan iOS:** di iPhone/iPad notifikasi web hanya bekerja bila aplikasi sudah **ditambahkan ke Layar Utama** (iOS/iPadOS 16.4+); tampilkan langkah "Bagikan → Tambah ke Layar Utama" bila terdeteksi iOS non-standalone.
- **Acceptance:** langganan tersimpan di server per perangkat; pencabutan menghapusnya; izin tidak pernah diminta otomatis saat halaman dimuat.

### FR-08 Pengiriman pengingat — M
- Scheduler Laravel berjalan tiap menit, mencari pengingat dengan `remind_at <= sekarang` dan `sent_at IS NULL`, lalu mengirim notifikasi (kanal Web Push + kanal database).
- Penandaan `sent_at` bersifat atomik agar tidak terkirim dua kali walau scheduler tumpang tindih.
- Isi notifikasi: judul tugas, tenggat, tombol aksi "Buka" (dan "Selesai" bila mudah). Klik membuka tugas di aplikasi.
- Langganan kedaluwarsa (respons 404/410 dari push service) dibersihkan.
- **Acceptance:** dengan Pest + `Notification::fake()`, pengingat jatuh tempo menghasilkan tepat satu notifikasi; pengingat masa depan tidak terkirim; pengingat tugas selesai tidak terkirim.

### FR-09 Kotak masuk notifikasi dalam aplikasi — S
- Ikon lonceng dengan jumlah belum dibaca; daftar notifikasi yang pernah dikirim (cadangan bila push ditolak atau tidak didukung).

### FR-10 Dashboard "Hari Ini" — M
- Sapaan memakai nama panggilan; tiga kartu ringkas (Terlambat, Hari ini, Selesai hari ini); daftar tugas hari ini dan yang terlambat; tombol tambah cepat.

### FR-11 Tema terang/gelap — M
- Pilihan: *Ikuti sistem / Terang / Gelap*. Mode gelap memakai **latar hitam**.
- Tersimpan di `localStorage` (instan, tanpa kedip) dan di `users.theme` (lintas perangkat).
- **Acceptance:** tidak ada *flash* tema salah saat muat ulang; kontras teks memenuhi ≥ 4.5:1 di kedua mode.

### FR-12 PWA — M
- `manifest.webmanifest` (nama, `display: standalone`, `start_url`, `theme_color`, ikon 192 dan 512 termasuk *maskable*).
- Service worker: *app shell* di-cache, halaman offline cadangan, penangan `push` dan `notificationclick`.
- Tombol/ajakan "Pasang aplikasi" bila `beforeinstallprompt` tersedia.
- Notifikasi pembaruan versi ("Ada versi baru — Muat ulang").
- **Acceptance:** lulus audit installable; saat offline, aplikasi membuka halaman offline yang ramah, bukan galat browser.
- **Catatan:** service worker hanya berjalan di HTTPS atau `localhost`.

### FR-13 Pengaturan akun — S
- Ubah nama panggilan, zona waktu, tema; kelola notifikasi; **hapus akun dan seluruh data** (konfirmasi dengan mengetik kata sandi).

### FR-14 Ekspor data — C
- Unduh tugas dalam JSON/CSV.

### FR-15 Quick-add dengan agen AI (Fase 2) — C
- Kolom ketik bebas ("Besok jam 3 kumpul laporan, ingatkan 1 jam sebelumnya") → agen memetakan ke bidang terstruktur → **pratinjau** → pengguna menyetujui sebelum disimpan.
- Detail aturan agen ada di `ai/agents.md` §10.

### FR-16 Tugas berulang (Fase 2) — C

---

## 6. Alur pengguna utama

**A. Pengguna baru**
`Beranda (hero) → Daftar → Setup Awal (nama, zona waktu) → [opsional] Aktifkan notifikasi → Dashboard "Hari Ini" (kosong, dengan ajakan tambah tugas)`

**B. Tambah tugas dengan pengingat**
`Dashboard → tombol "+" → modal: judul, tenggat, prioritas, pengingat → Simpan → tugas muncul di daftar (pembaruan instan)`

**C. Menerima pengingat**
`Scheduler (tiap menit) → Notifikasi push tiba di perangkat → klik → aplikasi terbuka di tugas → tandai selesai`

**D. Pasang sebagai aplikasi**
`Android/Chrome: ajakan "Pasang aplikasi". iOS: Bagikan → Tambah ke Layar Utama → buka dari ikon → aktifkan notifikasi.`

---

## 7. Desain dan pengalaman pengguna

### 7.1 Prinsip
1. **Cepat dulu:** aksi utama (tambah, selesai) satu langkah.
2. **Tegas tapi terbaca:** karakter neobrutalism tidak boleh mengorbankan keterbacaan.
3. **Mobile-first:** diuji pertama di layar ±375 px.

### 7.2 Token neobrutalism (titik awal — dituning saat implementasi)

| Token | Terang | Gelap (latar hitam) |
|---|---|---|
| `--background` | `#FFFDF5` (krem) | `#000000` |
| `--surface` (kartu) | `#FFFFFF` | `#111111` |
| `--foreground`/teks | `#0A0A0A` | `#F5F5F5` |
| `--border` | `#0A0A0A` | `#F5F5F5` |
| Lebar border | 3 px | 2–3 px (uji visual) |
| Bayangan | `4px 4px 0 0 #0A0A0A` | `4px 4px 0 0 #FFD60A` (aksen, karena bayangan hitam tak terlihat di latar hitam) |
| Radius | 0–6 px | 0–6 px |
| Aksen utama | `#FFD60A` (kuning) | `#FFD60A` |
| Aksen 2 / 3 / 4 | `#FF5C8A` pink · `#4D7CFF` biru · `#3DDC84` hijau | sama |
| Prioritas | tinggi = pink, sedang = kuning, rendah = hijau | sama |

**Aturan kontras:** teks di atas warna aksen **selalu hitam** (hitam di atas kuning/pink/hijau kontrasnya tinggi; **putih di atas biru `#4D7CFF` hanya ±3.7:1, tidak lulus 4.5:1**, sehingga biru dipakai untuk bidang/hiasan atau dengan teks hitam). Kontras ±nilai di atas adalah perhitungan kasar — verifikasi dengan alat kontras sebelum final.

Tipografi: satu font tebal untuk judul (mis. *Space Grotesk* atau *Archivo Black*) dan satu font bersih untuk isi (mis. *Inter*). Muat dengan `font-display: swap`.

Interaksi: tombol "tertekan" saat `:active` (geser `translate(4px,4px)` dan bayangan hilang); fokus keyboard dengan outline tebal yang jelas; hormati `prefers-reduced-motion`.

### 7.3 Komponen dan layout (HeroUI v3)
- HeroUI v3 dibangun di atas **React Aria Components** dan **Tailwind CSS v4**, theming lewat **CSS variable (OKLCH)**; API komponen **compound** (mis. `Card.Header`, `Modal.Dialog`) dan tombol memakai `onPress`, bukan `onClick`. Tidak perlu Provider.
- Strategi: pakai HeroUI sebagai basis komponen (Button, Card, Modal, Input, Select, Checkbox, Switch, Tabs, Tooltip, dsb. — **verifikasi nama dan ketersediaan di dokumentasi saat implementasi**), lalu "kulit" neobrutalism lewat override token dan `className`.
- Bungkus komponen di `resources/js/components/brut/*` (mis. `BrutButton`, `BrutCard`) agar gaya terpusat dan mudah dijelaskan di kelas.
- **Layout:**
  - *Beranda tamu (`/`)*: **hero section** (judul besar, sub-judul, CTA "Daftar" dan "Masuk", kartu pratinjau), fitur singkat, footer.
  - *Aplikasi (desktop)*: sidebar kiri (Hari Ini, Semua Tugas, Pengaturan) + area konten.
  - *Aplikasi (mobile)*: header ringkas, **bottom navigation**, tombol aksi mengambang "+".
- Interpretasi "layout hero ui" di sini = pola layout dan komponen **HeroUI** plus hero section pada beranda. Jika dosen/pemilik bermaksud lain, ubah §7.3 dan §13 (Q6).

### 7.4 Halaman

| Rute | Halaman | Akses |
|---|---|---|
| `/` | Beranda (hero) | tamu |
| `/login`, `/register` | Auth | tamu |
| `/setup` | Setup Awal | login, belum onboarded |
| `/today` | Dashboard Hari Ini | login + onboarded |
| `/tasks` | Semua tugas + filter | login + onboarded |
| `/settings/profile` | Nama, zona waktu, hapus akun | login |
| `/settings/appearance` | Tema | login |
| `/settings/notifications` | Izin & langganan push, tes | login |
| `/offline` | Halaman offline (cache SW) | publik |

### 7.5 Aksesibilitas
Target WCAG 2.2 AA: kontras, label form, urutan fokus, target sentuh ≥ 44 px, pesan galat yang jelas, tidak mengandalkan warna saja (prioritas juga ditulis sebagai teks/ikon).

---

## 8. Arsitektur teknis

### 8.1 Stack

| Lapisan | Pilihan | Catatan |
|---|---|---|
| Backend | **Laravel 13** | PHP minimum 8.3 menurut ringkasan rilis; banyak starter kit komunitas meminta 8.4–8.5 — cocokkan dengan PHP lokal |
| SPA bridge | **Inertia.js v3** + React 19 | v3 stabil sejak Mar 2026 (butuh PHP 8.2+, Laravel 11+, React 19+); **cek versi yang dibawa starter kit resmi saat `laravel new`** |
| UI | **React 19 + TypeScript** | komponen fungsi |
| Komponen | **HeroUI v3** (+ tema neobrutalism kustom) | Tailwind CSS v4 wajib |
| Auth | **Laravel Fortify** (dari starter kit React resmi) | login/registrasi/reset |
| DB | **SQLite** (dev) · **MySQL/PostgreSQL** (produksi) | migrasi + factory + seeder |
| Push | **`laravel-notification-channels/webpush`** + VAPID | `php artisan webpush:vapid` |
| PWA | `manifest` + **service worker tulis tangan** (`public/sw.js`) | lihat keputusan di bawah |
| Antrean | driver `database` | untuk pengiriman notifikasi |
| Uji | **Pest** | feature test + (opsional) browser test |
| Gaya kode | Laravel Pint, ESLint, Prettier, `tsc --noEmit` | |

### 8.2 Keputusan arsitektur penting
1. **Starter kit React resmi sebagai fondasi** — memberi auth, Inertia, Tailwind v4 secara cepat. Kit memakai shadcn/ui untuk halaman auth; kita **menggantinya bertahap dengan komponen HeroUI** agar tidak ada dua sistem UI yang tercampur lama-lama. Alternatif bila konflik gaya terlalu besar: komponen neobrutalism berbasis shadcn (mis. neobrutalism.dev, BoldKit) dengan pola layout ala HeroUI — keputusan dicatat di `ANALISIS.md` §5.
2. **Service worker tulis tangan** alih-alih `vite-plugin-pwa`: dokumentasi vite-pwa sendiri menyebut integrasi dengan Laravel rumit (direktori `public`, `buildBase`/`outDir`, entrypoint Blade). Untuk satu penangan `push` + cache sederhana, berkas `public/sw.js` lebih mudah dijelaskan. Jalur upgrade: `vite-plugin-pwa` mode `injectManifest`.
3. **Zona waktu:** simpan UTC, tampilkan dan hitung "hari ini" dengan `users.timezone`.
4. **Pengingat sebagai baris data** (`reminders`) yang dipindai scheduler — sederhana, dapat diuji, tidak butuh job tertunda per pengingat.

### 8.3 Diagram alur (teks)

```
Browser (React + Inertia) ──HTTPS──► Laravel (routes, controllers, policies)
   │  ▲                                     │
   │  └──── notificationclick/push ◄── Service Worker ◄── Push Service (FCM/APNs/Mozilla)
   │                                         ▲
   └── subscribe(VAPID public key) ──► push_subscriptions
                                             │
Scheduler (cron tiap menit) ─► reminders:dispatch ─► Queue ─► Notification (webpush + database)
                                             │
                                          Database
```

### 8.4 Struktur direktori yang diharapkan

```
app/
  Http/Controllers/{Task,Onboarding,Push,Settings}Controller.php
  Http/Middleware/EnsureOnboarded.php
  Http/Requests/{StoreTask,UpdateTask,Onboarding}Request.php
  Models/{Task,Reminder}.php
  Notifications/TaskReminder.php
  Policies/TaskPolicy.php
  Console/Commands/DispatchDueReminders.php
database/{migrations,factories,seeders}
resources/js/
  pages/{welcome,today,tasks/index,setup,settings/*}.tsx
  components/brut/*          # pembungkus HeroUI + gaya neobrutalism
  components/tasks/*
  lib/{push.ts,theme.ts}
  layouts/{app-layout,guest-layout}.tsx
public/{sw.js,manifest.webmanifest,icons/*,offline.html}
tests/Feature/*
ai/agents.md
PRD.md
```

### 8.5 Model data

**users** (tambahan dari bawaan): `name` (diisi saat setup; boleh null sebelum itu), `timezone` (string, default `UTC`), `theme` (`system|light|dark`, default `system`), `onboarded_at` (timestamp null).

**tasks**: `id`, `user_id` FK (cascade), `title` (string 120), `notes` (text null), `status` (`todo|doing|done`, default `todo`), `priority` (`low|medium|high`, default `medium`), `due_at` (timestamp UTC null), `due_has_time` (bool, default false), `label` (string 40 null), `completed_at` (timestamp null), `deleted_at`, timestamps.
Indeks: `(user_id, due_at)`, `(user_id, status)`.

**reminders**: `id`, `task_id` FK (cascade), `user_id` FK, `remind_at` (timestamp UTC), `offset_minutes` (int null — bila berbasis offset dari `due_at`), `sent_at` (timestamp null), timestamps.
Indeks: `(sent_at, remind_at)`.

**push_subscriptions** (dari paket webpush): `endpoint`, `public_key`, `auth_token`, `content_encoding`, relasi ke `users`.
**notifications** (database channel Laravel): bawaan `php artisan notifications:table`.

### 8.6 Rute dan endpoint

| Metode | Rute | Fungsi |
|---|---|---|
| GET/POST | `/setup` | tampilkan dan simpan Setup Awal |
| GET | `/today`, `/tasks` | halaman Inertia (query: `range`, `status`, `priority`, `q`, `sort`) |
| POST | `/tasks` | buat tugas (+ pengingat) |
| PATCH | `/tasks/{task}` | ubah tugas |
| PATCH | `/tasks/{task}/toggle` | tandai selesai/belum |
| DELETE | `/tasks/{task}` | hapus (soft) |
| POST | `/tasks/{id}/restore` | undo hapus |
| POST/DELETE | `/push/subscriptions` | simpan/hapus langganan perangkat |
| POST | `/push/test` | kirim notifikasi tes ke pengguna sendiri |
| PATCH | `/settings/*` | profil, tema |

### 8.7 Pengingat dan push — detail
1. `Schedule::command('reminders:dispatch')->everyMinute()->withoutOverlapping();`
2. Perintah mengambil `reminders` dengan `remind_at <= now()` dan `sent_at` null (dengan `chunkById`), untuk tugas yang belum selesai/terhapus.
3. Untuk tiap pengingat: *claim* atomik (`UPDATE ... SET sent_at = now() WHERE id = ? AND sent_at IS NULL`); bila 1 baris terpengaruh → antrekan `TaskReminder` ke pengguna.
4. `TaskReminder::via()` → `[WebPushChannel::class, 'database']`; `toWebPush()` membawa judul, isi, ikon, `data.url`.
5. Service worker: `push` → `showNotification`; `notificationclick` → fokus/buka `data.url`.
6. Server: kunci VAPID di `.env` (`VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`); kunci publik diteruskan ke JS lewat meta tag/props. **Kunci privat tidak boleh masuk repositori.**
7. Produksi: cron `* * * * * php artisan schedule:run`; *queue worker* (`php artisan queue:work`) lewat supervisor/systemd; HTTPS wajib.

### 8.8 Keamanan dan privasi
- Otorisasi lewat `TaskPolicy` pada setiap aksi; query selalu dibatasi `user_id`.
- Validasi dengan Form Request; perlindungan CSRF bawaan; rate limit login dan endpoint push.
- Data pribadi minimal: email, nama panggilan, tugas. Endpoint push adalah data pribadi — hapus saat akun dihapus atau pencabutan.
- Rahasia hanya di `.env`; sediakan `.env.example` tanpa nilai nyata.
- Tidak ada pelacak pihak ketiga.
- Selama pengembangan dengan agen AI: **jangan masukkan kata sandi, nomor identitas, data keuangan, atau data orang lain** ke prompt (aturan tugas).

---

## 9. Kebutuhan non-fungsional

| Aspek | Kebutuhan |
|---|---|
| Kinerja | Halaman utama interaktif < 3 dtk pada jaringan 4G sedang; tanpa N+1 query pada daftar tugas |
| Keandalan | Pengingat tidak terkirim ganda; kegagalan push tidak menggagalkan pembuatan tugas |
| Kompatibilitas | Chrome/Edge/Firefox terbaru (desktop & Android); Safari iOS/iPadOS 16.4+ untuk push (wajib terpasang di Layar Utama) |
| Responsif | 320–1440 px |
| Lokalisasi | Antarmuka Bahasa Indonesia; format tanggal `id-ID` |
| Pemeliharaan | Pint + ESLint bersih; komentar singkat pada logika non-trivial (scheduler, zona waktu) |
| Dapat dijelaskan | Setiap berkas inti bisa dijelaskan pemilik tanpa membuka AI |

---

## 10. Pengujian dan QA

**Pest feature test (minimum):**
- Auth: akses tanpa login ditolak; registrasi; login.
- Onboarding: pengguna belum onboarded diarahkan ke `/setup`; setelah setup tidak lagi.
- Tugas: buat/ubah/hapus/restore; validasi; isolasi antarpengguna (policy).
- Filter: "Hari ini/Terlambat" benar pada zona waktu non-UTC.
- Toggle selesai menonaktifkan pengingat.
- Pengingat: jatuh tempo → satu notifikasi (`Notification::fake()`); masa depan → tidak; selesai/terhapus → tidak; eksekusi ganda → tetap satu.

**Uji manual (checklist bukti dengan screenshot):**
Install PWA (Android + desktop), izin notifikasi (izinkan/tolak), notifikasi tes, pengingat nyata ≥ 3 skenario, mode offline, tema terang/gelap tanpa kedip, iOS Layar Utama (bila ada perangkat).

**Audit:** Lighthouse (PWA installable, Accessibility), pemeriksaan kontras manual untuk kedua tema.

**Definition of Done tiap fitur:** kode + uji lulus + dicoba manual + dicatat di log (`ai/agents.md` §8).

---

## 11. Rilis dan deploy

- **Repositori GitHub** publik/privat sesuai instruksi dosen; commit kecil dan bermakna; `README.md` berisi cara menjalankan (≤ 5 perintah).
- **Lokal:** `composer install`, `npm install`, `cp .env.example .env`, `php artisan key:generate`, `php artisan webpush:vapid`, `php artisan migrate --seed`, `composer run dev`. (Push berfungsi di `localhost` tanpa HTTPS di Chrome.)
- **Demo bersama/produksi (opsional):** host dengan HTTPS (mis. VPS atau platform Laravel), atur cron + queue worker. Tanpa itu, demo pengingat tetap bisa dari `localhost`.
- Tidak ada layanan berbayar yang diaktifkan untuk tugas ini.

---

## 12. Rencana kerja (milestone)

Estimasi kasar untuk satu orang dengan bantuan agen; sesuaikan dengan tenggat dosen (belum diketahui di PDF).

| # | Milestone | Hasil | Estimasi |
|---|---|---|---|
| M0 | Fondasi | Repo, starter kit, DB, token tema dasar, `agents.md` terpasang | 0.5 hari |
| M1 | Auth + Setup Awal | FR-01, FR-02 + uji | 0.5–1 hari |
| M2 | Tugas + filter + dashboard | FR-03, 04, 05, 10 + uji | 1–1.5 hari |
| M3 | Tema + UI neobrutalism/HeroUI + beranda hero | FR-11, §7 | 1 hari |
| M4 | PWA | FR-12 | 0.5–1 hari |
| M5 | Pengingat + web push | FR-06, 07, 08 (+09) | 1–1.5 hari |
| M6 | QA + **fitur manual tanpa AI** + bukti + laporan | uji, audit, screenshot, log, PDF | 1 hari |

**Fitur manual tanpa AI (syarat Misi 5):** pilih satu perubahan kecil tapi nyata dan kerjakan sendiri, mis. *lencana prioritas berwarna dengan label teks* atau *filter "Minggu ini"*. Catat berkas dan baris yang diubah, commit atas nama sendiri, dan siapkan penjelasannya.

---

## 13. Risiko, asumsi, pertanyaan terbuka

### 13.1 Risiko

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Push di iOS hanya jika terpasang di Layar Utama | Pengguna iPhone tak menerima pengingat | Panduan pemasangan (FR-07) + kotak masuk dalam aplikasi (FR-09) |
| Cron/queue tidak aktif di hosting | Pengingat tak pernah terkirim | Dokumentasikan; uji `schedule:run` manual; sediakan perintah `reminders:dispatch` |
| Bentrok gaya HeroUI vs shadcn bawaan kit | Waktu terbuang | Ganti komponen auth bertahap; wrapper `brut/*`; fallback ke kit neobrutalism berbasis shadcn |
| Versi Inertia/Laravel/PHP tak cocok | Gagal instal | Periksa `composer.json` kit; samakan PHP lokal |
| Agen AI menghasilkan kode yang tampak jalan tapi salah | Bug tersembunyi, gagal menjelaskan di kelas | Uji Pest, baca setiap diff, catat ≥ 3 kesalahan (`ai/agents.md` §8) |
| Batas pemakaian gratis agen | Terhenti di tengah | Pecah pekerjaan per milestone; siapkan agen cadangan (Jalur B) |
| Kontras neobrutalism buruk di mode gelap | Gagal aksesibilitas | Aturan teks hitam di atas aksen; audit kontras |

### 13.2 Asumsi
- Pemilik memakai Android/Chrome dan/atau laptop untuk demo push.
- Akses agen mengikuti Jalur A (Muse, hanya jika memenuhi syarat) atau Jalur B (agen lain yang disetujui dosen).
- Tenggat pengumpulan ditentukan dosen (tidak tercantum di PDF yang dibaca).

### 13.3 Pertanyaan terbuka
- **Q1.** PDF menulis "kerjakan tiga misi" dan "Pilih 3" sekaligus "hasil dua misi pilihan" pada daftar pengumpulan. Total 3 atau 4 misi? Konfirmasi ke dosen. Rencana ini mencakup 4 (Misi 5 + 1, 2, 3) sebagai batas atas.
- **Q2.** Jalur A (Muse) atau Jalur B? Syarat A: usia 18+ dan berada di negara tempat Muse tersedia.
- **Q3.** Hosting untuk demo bersama, atau cukup `localhost`?
- **Q4.** Apakah dosen mensyaratkan jenis database tertentu?
- **Q5.** Nama aplikasi final.
- **Q6.** "Layout hero ui" = pustaka HeroUI, hero section, atau keduanya? (Dokumen ini mengambil keduanya.)

---

## 14. Glosarium
**PWA** — aplikasi web yang dapat dipasang dan bekerja sebagian offline. **VAPID** — kunci yang mengidentifikasi server pengirim push. **Service worker** — skrip latar belakang browser untuk cache dan menerima push. **Inertia** — penghubung Laravel dengan React tanpa API terpisah. **Neobrutalism** — gaya desain dengan border tebal, bayangan keras, warna solid.

## 15. Sumber utama
Lihat daftar lengkap di `ANALISIS.md` §9. Yang paling relevan untuk PRD: dokumentasi Apple dan WebKit tentang Web Push; paket `laravel-notification-channels/webpush`; dokumentasi vite-plugin-pwa untuk Laravel; dokumentasi HeroUI v3; catatan rilis Inertia v3.
