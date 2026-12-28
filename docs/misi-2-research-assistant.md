# Misi 2 — AI Research Assistant (`Mini Research Report`)

## Pengingat Berbasis Web Push pada PWA dengan Laravel

> **Panjang target:** ±2 halaman (A4).
> **Tema terkait:** Fitur pengingat & notifikasi (K2 & K5) pada aplikasi **Kerjain**.
> **Status verifikasi:** 5 sumber utama dicantumkan di §6 — **pemilik wajib membuka dan memeriksa sendiri tiap tautan lalu mengisi tanggal akses dan centang di tabel §6**.

---

## 1. Latar Belakang & Pertanyaan Riset

Masalah utama pada aplikasi pencatat tugas pribadi di web adalah pengguna mudah melupakan tenggat karena aplikasi tidak berjalan di latar belakang seperti aplikasi native. **Progressive Web App (PWA)** bersama **Web Push API** memungkinkan aplikasi web mengirim pengingat langsung ke perangkat pengguna tanpa harus mempublikasikan aplikasi ke toko aplikasi dan cukup memelihara satu basis kode.

**Pertanyaan riset:**
1. Bagaimana alur kerja teknis Web Push dari browser hingga server Laravel?
2. Apa batasan platform utama (terutama Safari iOS/iPadOS, HTTPS, dan izin pengguna)?
3. Bagaimana cara mengintegrasikan Web Push dengan Laravel tanpa risiko pengingat terkirim ganda?
4. Bagaimana arsitektur Service Worker paling sederhana dan aman untuk aplikasi Laravel + Inertia?

---

## 2. Cara Kerja Web Push pada PWA

Alur standar Web Push terdiri dari lima tahap:
1. **Izin & langganan (klien):** Pengguna menekan tombol (gestur pengguna eksplisit). Browser memanggil `Notification.requestPermission()` lalu `registration.pushManager.subscribe()` dengan **VAPID public key** milik server.
2. **Penyimpanan endpoint (server):** Hasil langganan berisi `endpoint` unik push service browser (FCM untuk Chrome/Android, APNs untuk Safari, Mozilla Push untuk Firefox) beserta kunci enkripsi `p256dh` dan `auth`. Data disimpan di tabel `push_subscriptions` pada database Laravel.
3. **Penjadwalan & pengiriman (server):** Scheduler Laravel memindai tabel `reminders` setiap menit, menandai pengingat jatuh tempo secara atomik (`sent_at`), lalu mengirim payload terenkripsi dengan **VAPID private key** ke push service menggunakan paket `laravel-notification-channels/webpush` (berbasis `minishlink/web-push`).
4. **Penerimaan latar belakang (browser):** Push service meneruskan pesan ke **Service Worker** perangkat meski tab aplikasi sedang ditutup.
5. **Tampilan & aksi (`sw.js`):** Event `push` memanggil `self.registration.showNotification(...)`. Saat pengguna mengetuk notifikasi, event `notificationclick` membuka/memfokuskan aplikasi langsung ke URL tugas terkait (`data.url`).

---

## 3. Batasan Teknis Platform

| Aspek | Temuan Teknis | Implikasi Desain di Kerjain |
|---|---|---|
| **iOS / iPadOS** | Web Push di Safari iOS/iPadOS didukung sejak versi **16.4**, **hanya jika web app sudah ditambahkan ke Layar Utama** (*Home Screen / standalone*). Tidak memerlukan Apple Developer Program berbayar; namun **silent/invisible push dilarang** (izin dicabut bila SW tidak langsung menampilkan notifikasi). | Deteksi perangkat iOS non-standalone dan tampilkan panduan *"Bagikan → Tambah ke Layar Utama"* (diimplementasikan di `settings/notifications.tsx`). |
| **Gestur pengguna** | Permintaan izin notifikasi harus dipicu interaksi langsung (mis. klik tombol), bukan otomatis saat halaman dimuat (terutama disyaratkan Safari). | Alur 2 langkah: penjelasan ramah → tombol **"Aktifkan notifikasi"**. |
| **HTTPS** | Service Worker dan Push API hanya berjalan di `https://` atau `localhost` (untuk pengembangan lokal). | Demo lokal memakai `http://localhost:8000`; produksi wajib HTTPS. |
| **Izin ditolak** | Jika pengguna memblokir izin, aplikasi tidak bisa memunculkan popup izin lagi lewat JavaScript. | Sediakan petunjuk membuka pengaturan browser + **kotak masuk notifikasi dalam aplikasi** (`database` channel) sebagai cadangan. |
| **Langganan kedaluwarsa** | Endpoint push dapat mati (404/410) saat browser direset atau izin dicabut. | Tangani pembersihan langganan lama dan hapus seluruh langganan saat pengguna mematikan notifikasi atau menghapus akun. |
| **Windows / Laragon** | Pada PHP Windows tanpa variabel lingkungan `OPENSSL_CONF`, perintah `php artisan webpush:vapid` dapat gagal membuat kunci EC P-256. | Ditemukan langsung saat implementasi Kerjain: set `OPENSSL_CONF` ke `extras\ssl\openssl.cnf` milik PHP Laragon (didokumentasikan di `README.md`). |

---

## 4. Implementasi di Laravel & Pilihan Service Worker

### 4.1 Paket & Pengiriman (`laravel-notification-channels/webpush`)
- Model `User` memakai trait `HasPushSubscriptions` dan `Notifiable`.
- Notifikasi `TaskReminder` mengimplementasikan `ShouldQueue` dengan dua kanal: `WebPushChannel::class` dan `'database'`.
- Scheduler menjalankan `reminders:dispatch` setiap menit dengan `->withoutOverlapping()`.
- **Pencegahan kiriman ganda:** setiap baris `reminders` diklaim secara atomik (`UPDATE reminders SET sent_at = ? WHERE id = ? AND sent_at IS NULL`). Notifikasi hanya dikirim bila tepat `1` baris berhasil diklaim.
- **Zona waktu:** seluruh waktu `due_at` dan `remind_at` disimpan UTC; konversi tampilan dan filter *"Hari Ini / Terlambat"* memakai `users.timezone`.

### 4.2 Service Worker Tulis Tangan vs `vite-plugin-pwa`
Dokumentasi resmi Vite PWA menjelaskan bahwa integrasi dengan Laravel memerlukan penyesuaian ekstra karena perbedaan struktur direktori `public/`, `buildBase`/`outDir`, serta entrypoint Blade. Untuk cakupan MVP (satu handler `push`, `notificationclick`, dan cache fallback `/offline.html`), berkas `public/sw.js` tulis tangan lebih sederhana, mudah diaudit, dan mudah dijelaskan saat presentasi kelas. Selain itu, SW secara sengaja **tidak** meng-cache respons Inertia/halaman terautentikasi agar tidak menampilkan data usang atau data pengguna lain di perangkat bersama.

---

## 5. Rekomendasi

1. **Jangan jadikan push sebagai satu-satunya kanal:** kombinasikan `webpush` + kotak masuk dalam aplikasi (`database`) agar pengingat tetap terbaca saat izin ditolak atau perangkat iOS belum dipasang ke Layar Utama.
2. **Sertakan mekanisme anti-duplikasi & zona waktu per pengguna** sejak awal agar pengingat akurat dan tidak mengirim spam.
3. **Dokumentasikan kebutuhan proses latar belakang:** pengingat baru otomatis berjalan bila **scheduler (cron per menit)** dan **queue worker** aktif.
4. **Uji pada perangkat nyata** (minimal Chrome desktop dan Android) sebelum mengklaim notifikasi berjalan andal di produksi.

---

## 6. Daftar & Tabel Verifikasi 5 Sumber (WAJIB DIBUKA SENDIRI — `[ISI ANDA]`)

> Catatan kejujuran: tautan di bawah berasal dari bahan riset awal (`ANALISIS.md` §4 & §9). **Buka setiap halaman langsung di browser**, lalu isi tanggal akses, apakah klaim cocok, dan catatan hasil pengecekan Anda sendiri.

| # | Judul & URL | Dibuka? (Tanggal) | Klaim yang Diuji | Cocok? (Ya/Sebagian/Tidak) | Catatan Pribadi |
|---|---|---|---|---|---|
| 1 | Apple Developer — *Sending web push notifications in web apps and browsers* — https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers | `[ ] Tgl: ___` | Push memerlukan Service Worker yang menangani event push & izin lewat gestur pengguna | `[ ]` | `[ISI ANDA]` |
| 2 | WebKit — *Web Push for Web Apps on iOS and iPadOS* — https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/ | `[ ] Tgl: ___` | Dukungan Web Push di iOS/iPadOS 16.4+ hanya untuk web app di Layar Utama | `[ ]` | `[ISI ANDA]` |
| 3 | Packagist — `laravel-notification-channels/webpush` — https://packagist.org/packages/laravel-notification-channels/webpush | `[ ] Tgl: ___` | Paket mendukung Laravel Notification channel, trait `HasPushSubscriptions`, dan `webpush:vapid` | `[ ]` | `[ISI ANDA]` |
| 4 | Laravel News — *Laravel Web Push Notifications* — https://laravel-news.com/laravel-web-push-notifications | `[ ] Tgl: ___` | Alur VAPID key, migrasi `push_subscriptions`, dan pengiriman notifikasi ke subscriber | `[ ]` | `[ISI ANDA]` |
| 5 | Vite PWA — *Laravel Framework Guide* — https://vite-pwa-org.netlify.app/frameworks/laravel | `[ ] Tgl: ___` | Integrasi `vite-plugin-pwa` dengan Laravel membutuhkan penyesuaian direktori/build khusus | `[ ]` | `[ISI ANDA]` |
