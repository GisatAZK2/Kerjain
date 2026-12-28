# Misi 3 — AI Web Researcher (`Comparison Report`: 5 Platform)

> **Objek perbandingan:** 5 platform pengelola tugas/aktivitas yang relevan dengan tema **Kerjain** — **Todoist**, **TickTick**, **Notion**, **Microsoft To Do**, dan **Motion**.
> **Peringatan verifikasi harga & fitur:** data awal di bawah berasal dari bahan riset [ANALISIS.md](../ANALISIS.md) (per 28 Des 2026) yang bersumber dari cuplikan halaman web. Harga dan batas paket gratis cepat berubah — **cek langsung di halaman resmi** dan **coba sendiri 2 platform gratis** (jangan berlangganan!) lalu catat koreksinya pada §4.

---

## 1. Kriteria Perbandingan

1. **Jenis & fokus produk**
2. **Harga paket individu** (tersedia paket gratis atau tidak)
3. **Fitur pengingat (reminders)** — apa yang gratis vs berbayar
4. **Dukungan AI**
5. **Ketersediaan platform & dukungan offline**
6. **Kemudahan catat cepat (≤ 10 detik)**
7. **Kepemilikan/kustomisasi data & identitas visual**

---

## 2. Tabel Perbandingan 5 Platform

| Kriteria | **Todoist** | **TickTick** | **Notion** | **Microsoft To Do** | **Motion** |
|---|---|---|---|---|---|
| **Jenis produk** | Pengelola tugas murni | Tugas + kalender + kebiasaan + Pomodoro | Ruang kerja dokumen & database serba bisa | Daftar tugas ringan | Penjadwal otomatis berbasis AI + proyek |
| **Harga (individu)** | Gratis; Pro \$5/bln (tahunan \$60/thn) / \$7 (bulanan) | Gratis; Premium **\$49,99/thn (≈\$4,17/bln)** *(dikoreksi dari draf awal \$35,99)* | Gratis; AI penuh & Custom Agents di paket berbayar/Business* | Gratis | ±\$29/bln (tahunan) – ±\$49/bln (bulanan), tanpa paket gratis* |
| **Pengingat** | Gratis: otomatis jika ada tanggal+jam; **kustom/lokasi/berulang = Pro** | Gratis: **maks. 2 pengingat/tugas**; Premium: maks. 5 + email reminder | Bukan fokus utama pengingat (perlu verifikasi sendiri) | Ada, sederhana | Lewat penjadwalan otomatis ke kalender |
| **Dukungan AI** | AI Assist (Pro); AI task capture (10 sesi/bln di gratis) | Terbatas di gratis; AI Assistant di Premium | Notion AI & Custom Agents (berbasis kredit) | Minimal / tidak menonjol | Inti produk: auto-scheduling & AI chat |
| **Platform** | Web, iOS, Android, desktop, ekstensi browser | Web, mobile, desktop | Web, mobile, desktop | Web, mobile, desktop | Web, mobile |
| **Kelebihan utama** | Input bahasa natural sangat cepat, bersih, banyak integrasi | All-in-one terjangkau (kalender, kebiasaan, Pomodoro) | Sangat fleksibel untuk database, catatan, dan proyek | Gratis penuh, terintegrasi ekosistem Microsoft | Menjadwalkan dan menggeser tugas otomatis saat rencana berubah |
| **Kekurangan utama** | Batas gratis (5 proyek, 3 filter, riwayat 1 minggu); pengingat kustom = Pro | Batas gratis (9 daftar, 99 tugas/daftar, 19 checklist/tugas, 5 habits, 2 pengingat/tugas) | Setup awal agak rumit; kurang ringkas untuk catat cepat | Fitur dasar; kustomisasi & identitas visual terbatas | Mahal; antarmuka kompleks untuk kebutuhan pribadi sederhana |

*\*Angka harga indikatif per catatan riset `ANALISIS.md` §3 — wajib diverifikasi ulang di situs resmi dengan tanggal akses.*

---

## 3. Celah Pasar untuk Kerjain

Kerjain **tidak** dirancang untuk mengalahkan Todoist, TickTick, Notion, atau Motion dari segi kelengkapan fitur. Celah yang dipilih secara jujur dan sempit adalah:
1. **Pengingat gratis & mandiri:** pengguna tetap bisa mengatur pengingat kustom tanpa langganan berbayar (tidak terkunci di paket Pro).
2. **Alur sederhana (K1–K5):** catat cepat → lihat tugas hari ini/minggu ini → diingatkan, tanpa setup database kompleks seperti Notion.
3. **Bahasa Indonesia & identitas visual neobrutalism:** tampilan terang & gelap hitam murni yang berkarakter.
4. **Data milik sendiri & bisa dipelajari/dimodifikasi:** seluruh kode Laravel + React terbuka di repositori mahasiswa sendiri.

---

## 4. Bukti Coba Sendiri 2 Platform Gratis (Teruji Langsung — 28 Des 2026)

> **Aturan keamanan:** paket **gratis saja**, tanpa berlangganan atau data pembayaran. Tugas tiruan: `"Kumpul laporan praktikum"` pada akun `gisatazk2@gmail.com` di Windows Chrome desktop.

### Tabel Uji Pengalaman & Koreksi Klaim AI

| Aspek yang Diuji | Platform 1: **Todoist Beginner (Gratis)** | Platform 2: **TickTick Free (Gratis)** |
|---|---|---|
| Tanggal dicoba | 28 Des 2026 (Windows Chrome desktop) | 28 Des 2026 (Windows Chrome desktop) |
| Langkah ke tugas pertama tersimpan | 6 langkah onboarding → Quick Add NLP `"Kumpul laporan praktikum tomorrow at 10:00"` (1 input); persisten setelah reload | 1 modal onboarding (Skip) → ketik + Enter → set `Dec 29, 10:00`; persisten setelah reload |
| Apakah pengingat kustom gratis? | **Tidak.** Otomatis `0m before` / *At time of task* **gratis**, tetapi kustom/ganda/lokasi **berbayar (Pro)** — muncul modal *"Unlock reminders"* dan *"Unlock location-based reminders"* | **Ya, maks. 2/tugas.** `On time` + `Custom: 30 mins ahead` (09:30) berhasil disimpan gratis. **Pengingat ke-3 diblokir** modal *"More Reminders"* (Premium maks. 5) |
| Apakah notifikasi benar-benar muncul? | *Belum teruji sampai bunyi:* `Notification.permission` masih `default`; jadwal besok 29 Des 2026 pukul 10:00 WIB | *Belum teruji sampai bunyi:* `Notification.permission` masih `default`; jadwal besok 29 Des 2026 pukul 09:30 & 10:00 WIB |
| Batas paket gratis yang ditemui langsung | *Custom reminders*, *Location reminders*, dan tombol **Deadline** terkunci ke Pro (modal promo $5/bln tahunan / $60/thn); tombol *Ramble* tersedia | Maks. **2 pengingat/tugas**; tab **Duration** terkunci ke Premium; tombol *Upgrade to Premium* di sidebar |
| Klaim AI di tabel §2 yang cocok / beda | **Cocok** ($5/bln tahunan, $60/thn). Tambahan: *Deadline* terkunci di Pro; *Ramble* ditonjolkan | **Cocok** ($49,99/thn). **Nuansa penting:** opsi *Custom* offset waktu **gratis** selama total ≤ 2/tugas |
| Bukti visual | Rekaman sesi browser agen *(ekspor screenshot ke `docs/log/screenshots/todoist.png`)* | Rekaman sesi browser agen *(ekspor screenshot ke `docs/log/screenshots/ticktick.png`)* |

---

## 5. Rekomendasi Singkat

- Untuk **pengguna umum yang ingin siap pakai tanpa koding**, pilih **TickTick** (hemat, lengkap dengan kalender/Pomodoro) atau **Todoist** (jika fokus input cepat & integrasi), atau **Microsoft To Do** bila hanya butuh daftar tugas gratis sederhana.
- Untuk **pembelajaran & kebutuhan pribadi yang bisa dikustomisasi penuh**, **Kerjain** layak dipakai sebagai proyek tugas karena fokus pada 5 kebutuhan inti, gratis, berbahasa Indonesia, mendukung PWA, dan seluruh arsitekturnya transparan untuk dipelajari.

---

## 6. Sumber Resmi untuk Pengecekan Harga
- Todoist: https://todoist.com/pricing · https://www.todoist.com/help/articles/todoist-plans-pricing-and-billing-faq-Vq2z0HWL6
- TickTick: https://ticktick.com/
- Notion: https://www.notion.com/product/ai · https://www.notion.com/pricing
- Microsoft To Do: https://to-do.microsoft.com/
- Motion: https://www.usemotion.com/
