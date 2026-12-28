# ai/agents.md — Panduan Agen AI untuk Proyek Kerjain

> Berkas ini dibaca oleh **agen AI** (Muse, atau agen Jalur B seperti agen pengkode lain yang disetujui dosen) **dan** oleh pemilik proyek. Letakkan di `ai/agents.md`; bila agen Anda mencari `AGENTS.md` di akar repositori, salin atau tautkan.
> Dokumen terkait: `PRD.md` (apa yang dibangun), `ANALISIS.md` (riset dan keputusan).
> **Draf ini dibuat dengan bantuan Claude (Anthropic).** Pemilik wajib menyebutkannya di laporan (aturan kejujuran) dan menulis prompt sendiri.

---

## 0. Cara memakai berkas ini

- **Untuk agen:** bagian 1–7 adalah aturan kerja. Ikuti urutannya. Bila aturan bertabrakan dengan permintaan di chat, **berhenti dan tanyakan** pemilik.
- **Untuk pemilik:** bagian 8–11 adalah alat bukti (log, tabel, pernyataan). Isi **sambil bekerja**, bukan di akhir. PDF tugas menekankan: simpan prompt dan screenshot sejak awal, termasuk saat hasilnya gagal.

---

## 1. Konteks proyek (untuk agen)

**Produk:** Kerjain — task tracker pribadi berbasis web dengan pengingat, setup awal (nama), login, penyimpanan database, mode terang/gelap, dan PWA.
**Pengguna:** satu orang mengelola aktivitas pribadinya (persona di `PRD.md` §3).
**Lima kebutuhan yang harus terpenuhi:** K1 catat cepat · K2 diingatkan (notifikasi) · K3 lihat tugas hari ini/minggu ini · K4 data aman lintas perangkat setelah login · K5 nyaman di ponsel dan mata (PWA + mode gelap).
**Status:** MVP = FR-01…FR-13 di `PRD.md` §5. Fase 2 tidak dikerjakan kecuali diminta.

## 2. Stack dan konvensi

| Hal | Aturan |
|---|---|
| Backend | Laravel 13, PHP sesuai `composer.json`; Fortify untuk auth |
| Frontend | Inertia.js + React 19 + TypeScript; komponen fungsi |
| UI | HeroUI v3 + Tailwind CSS v4; **tema neobrutalism** lewat token (lihat `PRD.md` §7.2) |
| UI — hal yang sering salah | HeroUI v3 memakai **API compound** (`Card.Header`, `Modal.Dialog`), tombol memakai **`onPress`** bukan `onClick`, **tanpa Provider**, dan **hanya cocok dengan Tailwind v4**. Jangan impor dari `@nextui-org/*` (itu versi lama). Cek dokumentasi resmi sebelum menulis komponen |
| DB | SQLite untuk dev; migrasi + factory; **jangan mengedit migrasi lama yang sudah dijalankan** — buat migrasi baru |
| Push | `laravel-notification-channels/webpush`; kunci VAPID di `.env` |
| PWA | `public/sw.js` + `public/manifest.webmanifest` tulis tangan |
| Waktu | Simpan **UTC**; hitung dan tampilkan dengan `users.timezone` |
| Uji | **Pest**; setiap fitur baru datang dengan uji |
| Gaya | Laravel Pint, ESLint, Prettier; TypeScript ketat (tanpa `any` tanpa alasan) |
| Bahasa UI | Bahasa Indonesia |

**Perintah umum** (periksa `composer.json`/`package.json` bila berbeda):
```bash
composer install && npm install
cp .env.example .env && php artisan key:generate
php artisan webpush:vapid
php artisan migrate --seed
composer run dev            # server + vite + queue (sesuai skrip proyek)
php artisan test            # atau ./vendor/bin/pest
./vendor/bin/pint           # format PHP
npm run lint && npm run build
```

**Struktur direktori yang diharapkan:** lihat `PRD.md` §8.4.

## 3. Aturan keamanan dan etika (WAJIB, dari PDF tugas)

Agen **tidak boleh**:
1. Menyetujui, memulai, atau melanjutkan **pembelian, pemesanan, langganan, atau checkout** apa pun. Tugas ini tidak butuh biaya. (Muse punya kemampuan checkout dan mengirim email — jangan diberi alasan memakainya.)
2. Meminta atau menerima **kata sandi, nomor identitas, data keuangan, atau data milik orang/perusahaan lain**. Pakai data tiruan (seeder/factory).
3. Menghubungkan **email, kalender, atau penyimpanan pribadi** pemilik. Bila pemilik tetap ingin mencoba, pakai **akun khusus tugas/akun baru**.
4. Menyimpan rahasia (kunci VAPID privat, `APP_KEY`, token API) di repositori. Hanya `.env`; `.env.example` berisi placeholder.
5. Menjalankan perintah destruktif (`rm -rf`, `git push --force`, `migrate:fresh` pada data penting, mengubah riwayat git) tanpa persetujuan eksplisit.
6. Meniru wajah/suara orang lain, atau memakai media berhak cipta tanpa izin (relevan bila ada ilustrasi/ikon).

Agen **harus**:
- **Menunjukkan rencana lebih dulu dan menunggu persetujuan** sebelum mengubah file (pemilik mengoreksi rencana dulu).
- **Meminta izin** sebelum: menginstal paket baru, mengakses jaringan di luar registri paket, membuka browser, atau menyentuh file di luar folder proyek. Pemilik **membaca setiap permintaan izin** sebelum menyetujui.
- Berhenti dan bertanya saat ragu, daripada menebak.

## 4. Alur kerja agen (urutan wajib)

```
1. PLAN    → tulis rencana per milestone (file yang akan dibuat/diubah, risiko). BERHENTI, tunggu persetujuan.
2. BUILD   → kerjakan SATU milestone kecil; commit kecil dengan pesan jelas.
3. TEST    → jalankan Pest + lint + build; jalankan fitur di browser bila tersedia.
4. REPORT  → laporkan jujur: apa yang lulus, apa yang GAGAL, apa yang belum dicoba. Dilarang mengklaim "sudah diuji" untuk hal yang tidak dijalankan.
5. FIX     → perbaiki kegagalan, atau serahkan ke pemilik bila di luar kemampuan.
6. LOG     → catat prompt, hasil, dan kesalahan (bagian 8).
```

**Kejujuran hasil:** laporan agen yang memuat kata "berhasil" harus disertai bukti (keluaran uji, screenshot, atau langkah yang bisa diulang). Fitur yang gagal ditulis gagal.

## 5. Definition of Done

**Per fitur:** kode + uji Pest lulus + lint bersih + dicoba manual + criteria penerimaan di `PRD.md` terpenuhi + dicatat di log.
**Per milestone (M0–M6, `PRD.md` §12):** semua fitur di dalamnya DONE, `npm run build` sukses, README diperbarui bila cara menjalankan berubah.
**Proyek:** 5/5 kebutuhan terpenuhi, checklist uji manual PRD §10 lengkap dengan screenshot, repo GitHub siap, 1 fitur manual tanpa AI terdokumentasi.

## 6. Daftar jebakan yang sudah diketahui (agen: baca sebelum menulis)

| Area | Jebakan |
|---|---|
| Web Push | `Notification.requestPermission()` + `subscribe()` harus dipanggil **langsung dari event klik**; jangan otomatis saat muat halaman |
| iOS | Notifikasi web hanya jika aplikasi **ditambahkan ke Layar Utama** (iOS/iPadOS 16.4+). Deteksi dan tampilkan panduan |
| Service worker | Hanya HTTPS atau `localhost`. Jangan meng-cache respons Inertia/halaman terautentikasi secara agresif (risiko menampilkan data usang atau data pengguna lain di perangkat bersama) |
| Zona waktu | Jangan memakai `now()` server untuk "hari ini" pengguna. Uji di zona non-UTC |
| Scheduler | Pengingat jangan terkirim ganda: gunakan *claim* atomik `sent_at` |
| Inertia v3 | Axios tidak lagi bawaan; sebagian API berganti nama dari v2 (mis. `Inertia::lazy` → `Inertia::optional`, event dan konfigurasi). Cek panduan upgrade bila kode contoh dari internet error |
| HeroUI | Lihat tabel §2 |
| Kontras | Teks putih di atas biru `#4D7CFF` tidak lulus 4.5:1; teks di atas warna aksen = hitam |
| Mode gelap | Bayangan hitam tidak terlihat di latar hitam — pakai bayangan berwarna aksen |
| Starter kit | Kit resmi memakai shadcn/ui; jangan mencampur dua sistem komponen tanpa wrapper `brut/*` |

## 7. Skeleton prompt (isi dengan kata-kata Anda sendiri)

PDF tugas: *"Tulis prompt Anda sendiri. Contoh di atas tidak boleh disalin utuh."* Berikut **kerangka isian**, bukan prompt jadi. Tulis ulang dengan bahasa dan keputusan Anda.

```
[TUJUAN]            Apa yang ingin Anda hasilkan, untuk siapa, dalam satu-dua kalimat.
[PENGGUNA & 5 KEBUTUHAN]  Tempel 5 kebutuhan yang SUDAH Anda tulis sebelum membuka AI.
[STACK]             Framework, versi, gaya UI, PWA, database (dari ai/agents.md §2).
[FITUR WAJIB]       Daftar FR yang dikerjakan SEKARANG (satu milestone saja).
[BATASAN]           Apa yang tidak boleh (bagian 3), data tiruan saja, tanpa biaya.
[KRITERIA SELESAI]  Cara Anda memeriksa: uji apa yang harus lulus, apa yang harus terlihat di browser.
[PROSES]            "Tunjukkan rencana lebih dulu dan tunggu persetujuan saya. Setelah selesai, jalankan
                     uji dan laporkan yang GAGAL apa adanya."
```

Tips: satu prompt = satu milestone kecil; sebutkan berkas atau FR secara spesifik; minta agen menunjukkan bukti, bukan hanya pernyataan.

---

## 8. Alat bukti kerja (isi sambil bekerja)

### 8.1 Log prompt dan screenshot

| # | Tanggal/jam | Alat (Muse / agen lain / chatbot) | Prompt (tempel utuh atau tautan berkas) | Hasil singkat (berhasil/gagal/sebagian) | Screenshot (nama berkas) |
|---|---|---|---|---|---|
| 1 | | | | | |

Simpan prompt di `docs/log/prompts/NN-judul.md` dan gambar di `docs/log/screenshots/` agar masuk lampiran.

### 8.2 Log kesalahan AI dan perbaikannya (minimal 3 — syarat laporan)

| # | Kesalahan yang ditemukan | Di mana/bagaimana ketahuan | Dampak | Diperbaiki oleh (AI/saya) | Perbaikan | Bukti (commit/uji) |
|---|---|---|---|---|---|---|
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |

Contoh *jenis* kesalahan yang layak dicari (bukan jawaban jadi — buktikan sendiri bahwa Anda menemukannya): hitungan "hari ini" salah di zona waktu non-UTC; pengingat terkirim dua kali; izin notifikasi diminta tanpa klik; kontras buruk di mode gelap; kode HeroUI/Inertia versi lama; klaim "sudah diuji" tanpa menjalankan uji; sumber riset yang tidak ada atau kutipan yang tidak cocok.

### 8.3 Tabel "Chatbot atau agen?" (percobaan Misi 5 — salin dari PDF)

Berikan **prompt awal yang sama** kepada satu chatbot (mis. ChatGPT/Gemini mode chat biasa) dan kepada agen. Isi dengan data percobaan Anda.

| Yang diukur | Chatbot | Agen |
|---|---|---|
| Waktu sampai aplikasi berjalan (menit) | | |
| Jumlah prompt | | |
| Jumlah error yang ditemukan | | |
| Kebutuhan pengguna yang terpenuhi (dari 5) | | |
| Jumlah campur tangan Anda | | |
| Tindakan yang dilakukan AI sendiri | | |

**Definisi pengukuran (putuskan sebelum mulai agar adil):**
- *Waktu sampai berjalan:* dari prompt pertama sampai `login → tambah tugas → muat ulang → data masih ada` berhasil tanpa Anda mengedit kode.
- *Jumlah prompt:* semua pesan Anda ke alat itu (termasuk perbaikan).
- *Error:* galat saat instal/jalan + perilaku salah yang Anda temukan.
- *Campur tangan:* setiap kali Anda menyalin-tempel galat, mengedit berkas, menjalankan perintah sendiri, atau menyetujui izin.
- *Tindakan AI sendiri:* membuat berkas, menjalankan perintah, menjalankan uji, membuka browser — hal yang chatbot hanya bisa menyarankan.

**Paragraf penutup (wajib):** satu paragraf — untuk pekerjaan ini, mana yang Anda pilih dan mengapa, berdasarkan angka di atas. Tulis sendiri.

### 8.4 Fitur manual tanpa AI (syarat Misi 5)

| Item | Isi |
|---|---|
| Fitur yang saya ubah | |
| Berkas dan baris | |
| Commit (hash) | |
| Mengapa saya memilihnya | |
| Penjelasan 3 kalimat untuk kelas | |

### 8.5 Persiapan menjelaskan kode di kelas
Siapkan jawaban singkat untuk: (1) bagaimana request tugas mengalir dari React → Inertia → controller → database; (2) bagaimana `TaskPolicy` mencegah akses data orang lain; (3) bagaimana scheduler menemukan pengingat dan mencegah kiriman ganda; (4) bagaimana service worker menerima push; (5) mengapa UTC + `users.timezone`; (6) satu keputusan yang agen buat dan Anda ubah, beserta alasannya.

---

## 9. Playbook per misi

Urutan kerja yang disarankan: **mulai Misi 1 hari pertama** (butuh 7 hari data nyata), kerjakan **Misi 5** sebagai jalur utama, dan jalankan **Misi 3 dan Misi 2** lebih awal karena hasilnya memberi bahan untuk PRD. Penomoran memakai **nomor di PDF**.

### Ringkasan pemetaan

| Nama di rencana | No. PDF | Wajib? | Hasil | Bukti kerja Anda |
|---|---|---|---|---|
| AI Productivity Agent | **5** | Wajib | Productivity System (task tracker yang berjalan) | Repositori GitHub + 1 fitur yang Anda ubah tanpa AI |
| AI Personal Assistant | **1** | Pilihan | Personal Planner (jadwal 7 hari + revisi) | Rencana dibandingkan dengan kegiatan nyata |
| AI Research Assistant | **2** | Pilihan | Mini Research Report, 2 halaman | 5 sumber dibuka dan dicek |
| AI Web Researcher | **3** | Pilihan | Comparison Report (5 platform) | 2 platform dicoba sendiri |

> Syarat agen: Misi 5 **wajib** memakai agen. Misi 1–3 boleh chatbot (ChatGPT/Claude) atau agen. Dokumen riset awal untuk Misi 2 dan 3 sudah dirintis di `ANALISIS.md` §3–§4, tetapi **bukan pengganti** pekerjaan Anda: bukti "5 sumber dibuka dan dicek" dan "2 platform dicoba sendiri" harus nyata.

### 9.1 Misi 5 — AI Productivity Agent (WAJIB, wajib pakai agen)

| Aspek | Isi |
|---|---|
| Peran agen | Pengembang pendamping: merencanakan, menulis, menguji, melaporkan |
| Masukan | `PRD.md`, `ai/agents.md`, 5 kebutuhan Anda |
| Keluaran | Repo Kerjain berjalan (FR-01…13), README, uji Pest |
| Langkah | (1) Tulis 5 kebutuhan sebelum buka AI → (2) prompt awal (skeleton §7) → (3) minta **rencana** per milestone, koreksi → (4) baca setiap izin → (5) periksa hasil, catat kesalahan → (6) simpan prompt+screenshot |
| Percobaan banding | Prompt yang sama ke chatbot; isi tabel §8.3 |
| Bukti | Repo GitHub; §8.1–8.4 terisi; 1 fitur manual |
| Periksa | Checklist `PRD.md` §10; Lighthouse; Pest hijau |

### 9.2 Misi 1 — AI Personal Assistant (Personal Planner)

| Aspek | Isi |
|---|---|
| Peran agen/chatbot | Perencana jadwal pribadi |
| Masukan dari Anda | Kegiatan tetap 7 hari ke depan (kuliah, kerja, ibadah, istirahat), target (mis. menyelesaikan milestone Kerjain), jam bebas. **Jangan** sertakan data pribadi sensitif atau data orang lain |
| Keluaran | Jadwal 7 hari + **revisi** setelah ada perubahan mendadak (Anda tentukan perubahannya, mis. jadwal kuliah bergeser atau sakit ringan 1 hari — tanpa detail medis) |
| Langkah | (1) Tulis kegiatan tetap → (2) prompt: tujuan, batasan (jam tidur, durasi maks. kerja fokus), kriteria selesai → (3) minta rencana dulu → (4) setujui → (5) **picu perubahan mendadak** di hari ke-3 atau ke-4 dan minta revisi → (6) **jalani**, isi tabel rencana vs nyata tiap malam |
| Bukti | Tabel di bawah; screenshot jadwal awal dan revisi |
| Periksa | Tidak ada bentrok jam; beban realistis; revisi tidak menghapus kegiatan tetap; selisih rencana vs nyata dijelaskan |

**Tabel rencana vs nyata (harian):**

| Hari | Kegiatan terencana | Jam rencana | Terlaksana? (ya/sebagian/tidak) | Jam nyata | Alasan selisih |
|---|---|---|---|---|---|
| 1 | | | | | |

Hasil analisis: persentase terlaksana, 2–3 pola penyebab selisih, apa yang Anda ubah pada rencana, apakah AI cenderung terlalu optimis.

### 9.3 Misi 2 — AI Research Assistant (Mini Research Report, 2 halaman)

| Aspek | Isi |
|---|---|
| Peran | Asisten riset: mencari, meringkas, menyusun laporan bersumber |
| Topik yang disarankan | "Web Push Notification pada PWA dengan Laravel" (selaras tema). Draf bahan: `ANALISIS.md` §4 |
| Keluaran | Laporan 2 halaman: latar, temuan utama, batasan teknis, rekomendasi, daftar sumber |
| Langkah | (1) Tulis 3–4 pertanyaan riset → (2) prompt dengan kriteria: setiap klaim punya sumber, tandai yang belum terverifikasi → (3) minta daftar sumber dulu → (4) **buka dan baca sendiri 5 sumber** → (5) cocokkan klaim ↔ sumber → (6) revisi |
| Bukti | Tabel verifikasi di bawah |
| Periksa | Tautan hidup; klaim/angka ada di sumber; tidak ada sumber "karangan"; tanggal akses dicatat |

**Tabel verifikasi sumber (5 wajib dibuka):**

| # | Judul & URL | Dibuka? (tanggal) | Klaim AI yang diuji | Cocok dengan sumber? | Catatan |
|---|---|---|---|---|---|
| 1 | | | | | |

### 9.4 Misi 3 — AI Web Researcher (Comparison Report, 5 platform)

| Aspek | Isi |
|---|---|
| Peran | Peneliti web: mengumpulkan dan membandingkan layanan |
| Objek | 5 aplikasi pengelola tugas — draf di `ANALISIS.md` §3 (Todoist, TickTick, Notion, Microsoft To Do, Motion) |
| Keluaran | Comparison Report: kriteria, tabel, kelebihan/kekurangan, celah untuk Kerjain, rekomendasi |
| Langkah | (1) Tentukan 6–8 kriteria (harga, pengingat, AI, platform, offline, data) → (2) minta tabel awal + sumber → (3) **coba sendiri 2 platform** (paket gratis, **jangan berlangganan**) → (4) bandingkan klaim AI dengan pengalaman Anda → (5) koreksi → (6) laporan |
| Bukti | Screenshot penggunaan 2 platform + tabel koreksi (klaim AI vs fakta) |
| Periksa | Harga/paket dicek di halaman resmi (harga cepat berubah dan antar sumber sering beda); tanggal akses dicatat |

### 9.5 Pernyataan kejujuran (lampirkan di laporan)

```
Alat AI yang saya pakai:
- [Muse / agen lain: nama + versi/tanggal akses] untuk: ...
- [Chatbot pembanding: nama] untuk: ...
- Claude (Anthropic) untuk: menyusun draf awal PRD.md, ai/agents.md, ANALISIS.md dan riset awal.
Bagian yang saya kerjakan sendiri: [mis. 5 kebutuhan, fitur manual X, uji manual, pembacaan 5 sumber, 2 platform yang dicoba, paragraf kesimpulan].
Bagian yang saya ubah dari keluaran AI: [daftar singkat].
```

---

## 10. Agen di dalam aplikasi (Fase 2 — opsional)

Bukan bagian MVP. Bila dikerjakan setelah MVP stabil (FR-15):

- **Fungsi:** *quick-add* bahasa natural → keluaran **terstruktur** (judul, tenggat, prioritas, pengingat) → **pratinjau dan persetujuan pengguna** → baru disimpan.
- **Implementasi:** Laravel AI SDK (`composer require laravel/ai`): agen = kelas PHP dengan instruksi, *tools*, dan skema keluaran terstruktur. SDK mendukung banyak penyedia (OpenAI, Anthropic, Gemini, dll.).
- **Pagar pengaman:** agen **tidak** menulis ke database langsung — hanya mengusulkan; semua perubahan lewat validasi Form Request yang sama; batasi panjang masukan; kunci API hanya di `.env`; jangan kirim data pengguna lain; catat pemakaian token; tangani kegagalan API dengan pesan ramah.
- **Biaya:** kunci API biasanya berbayar/berkuota — **jangan** mengaktifkan penagihan untuk tugas ini; pakai kuota gratis bila ada atau tinggalkan sebagai rancangan.
- **Uji:** pakai *fake* bawaan SDK, jangan memanggil API sungguhan di uji otomatis.
- Fitur pencarian web milik penyedia (WebSearch/WebFetch di SDK) tidak tersedia merata di semua penyedia — verifikasi sebelum bergantung padanya.

## 11. Checklist akhir sebelum mengumpulkan

PDF meminta: laporan PDF (maks. 8 halaman di luar lampiran), tautan repo Misi 5, hasil misi pilihan (berkas/tautan), lampiran log prompt + screenshot. Isi laporan: identitas dan jalur akses, tema dan 5 kebutuhan, hasil misi, tabel perbandingan, **minimal 3 kesalahan AI + perbaikannya**, kesimpulan.

- [ ] Identitas + jalur akses (A/B) tertulis
- [ ] Tema + 5 kebutuhan (ditulis sebelum membuka AI)
- [ ] Repo GitHub berjalan; README jelas; tidak ada rahasia di riwayat commit
- [ ] 1 fitur manual tanpa AI + penjelasan
- [ ] Tabel Chatbot vs Agen terisi + paragraf pilihan
- [ ] ≥ 3 kesalahan AI + perbaikan
- [ ] Bukti tiap misi pilihan (rencana vs nyata / 5 sumber dibuka / 2 platform dicoba)
- [ ] Pernyataan alat AI yang dipakai (termasuk Claude untuk draf dokumen)
- [ ] Siap menjelaskan kode di kelas (§8.5)
- [ ] Jumlah misi dikonfirmasi ke dosen (PDF ambigu: 3 atau 4)
