# Kerjain — Task Tracker Pribadi dengan Pengingat (PWA)

Aplikasi web progresif (PWA) untuk mencatat aktivitas pribadi, melihat tugas hari ini/minggu ini, dan menerima pengingat notifikasi tepat waktu. Dibangun dengan **Laravel 13**, **Inertia.js v3**, **React 19 + TypeScript**, **Tailwind CSS v4**, **HeroUI v3**, tema **neobrutalism** (terang & gelap latar hitam), dan **Web Push**.

> Dokumen proyek: [PRD.md](PRD.md) · [ANALISIS.md](ANALISIS.md) · [ai/agents.md](ai/agents.md)

## Menjalankan Secara Lokal (≤ 5 perintah)

```bash
composer install && npm install
cp .env.example .env && php artisan key:generate
php artisan webpush:vapid
php artisan migrate --seed
composer run dev
```

> **Catatan Windows / Laragon:** bila `php artisan webpush:vapid` menampilkan galat `Unable to create the key`, set `OPENSSL_CONF` ke berkas `openssl.cnf` PHP Anda terlebih dahulu:
> ```powershell
> $env:OPENSSL_CONF="C:\laragon\bin\php\php-8.5.12-1-Win32-vs17-x64\extras\ssl\openssl.cnf"
> php artisan webpush:vapid
> ```
> Pastikan juga ekstensi `pdo_sqlite`, `sqlite3`, dan `gmp` aktif di `php.ini`.

## Akun Demo (Data Tiruan Seeder)

- Email: `dina@example.test`
- Password: `password123`

## Pengingat & Web Push

- Scheduler dijalankan tiap menit untuk memindai pengingat jatuh tempo (`sent_at IS NULL`) secara atomik:
  ```bash
  php artisan reminders:dispatch   # jalankan manual sekali untuk uji
  php artisan schedule:work        # scheduler lokal selama pengembangan
  php artisan queue:work           # proses pengiriman notifikasi (driver database)
  ```
- Produksi: tambahkan cron `* * * * * php /path/artisan schedule:run` dan jalankan `queue:work` lewat supervisor/systemd. Wajib HTTPS (browser juga mengizinkan `localhost`).
- **iOS / iPadOS (16.4+):** notifikasi web hanya aktif jika aplikasi ditambahkan ke Layar Utama (*Bagikan → Tambah ke Layar Utama*).

## Pengujian & Pemeriksaan Kualitas

```bash
php artisan test          # Pest feature test
./vendor/bin/pint --test  # format PHP
npm run typecheck         # TypeScript strict check
npm run build             # build produksi Vite
```
