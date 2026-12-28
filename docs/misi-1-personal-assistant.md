# Misi 1 — AI Personal Assistant (`Personal Planner`)

> **Tema:** Membangun & menguji **Kerjain** (task tracker pribadi dengan pengingat) selama liburan Nataru 7 hari.
> **Pengguna:** Mahasiswa semester 3 (satu orang, jadwal fokus maks. 2 jam/sesi dengan jeda).
> **Batasan:** Tidak ada bentrok jam; menjaga jam tidur (23:00–06:00), makan, ibadah, dan istirahat; tanpa data sensitif pribadi atau data orang lain.

---

## 1. Masukan Kegiatan Tetap (Harian)

| Slot Waktu | Kegiatan Tetap |
|---|---|
| 06:00 – 07:30 | Bangun, ibadah pagi, sarapan, persiapan |
| 12:00 – 13:00 | Ibadah siang, makan siang, istirahat |
| 15:15 – 15:45 | Ibadah sore & peregangan |
| 18:00 – 19:30 | Ibadah malam, makan malam, waktu keluarga/istirahat |
| 23:00 – 06:00 | Tidur malam (7 jam) |

---

## 2. Jadwal Awal 7 Hari (Rencana Versi 1)

| Hari | Pagi (08:00–11:30) | Siang–Sore (13:30–17:30) | Malam (19:30–22:00) | Target Harian |
|---|---|---|---|---|
| **Hari 1** *(Sen, 29 Des)* | Tulis 5 kebutuhan pengguna & rapikan `PRD.md` (08:30–10:30) | **Misi 5 (M0–M1):** setup Laravel, DB, auth & onboarding (13:30–16:00) | Catat realisasi Hari 1 + uji login/setup lokal (19:30–20:30) | Fondasi repo & auth berjalan |
| **Hari 2** *(Sel, 30 Des)* | **Misi 5 (M2):** CRUD tugas, filter tanggal zona waktu, dashboard (08:30–11:00) | **Misi 3:** susun tabel 5 platform & **coba gratis Todoist** (13:30–15:15; 15:45–17:00) | Uji filter & isi tabel realisasi Hari 2 (19:30–20:30) | M2 selesai + 1 platform dicoba |
| **Hari 3** *(Rab, 31 Des)* | **Misi 5 (M3):** tema neobrutalism terang/gelap & beranda hero (08:30–11:00) | **Misi 3:** **coba gratis TickTick** & tulis koreksi tabel (13:30–15:15; 15:45–16:45) | Waktu bebas/malam tahun baru (20:00–22:00) | M3 selesai + Misi 3 lengkap |
| **Hari 4** *(Kam, 1 Jan)* | Istirahat / mulai santai (09:30–11:00): baca 2 sumber Web Push (**Misi 2**) | **Misi 5 (M4):** manifest, service worker, ikon & halaman offline (14:00–16:30) | Baca 3 sumber tersisa Misi 2 & isi tabel verifikasi (19:30–21:00) | M4 selesai + 5 sumber dicek |
| **Hari 5** *(Jum, 2 Jan)* | **Misi 5 (M5):** pengingat, scheduler atomik, Web Push & kotak masuk (08:30–11:00) | **Misi 2:** susun laporan 2 halaman dari sumber terverifikasi (13:30–15:15) + uji push lokal (15:45–17:00) | Evaluasi mingguan & catatan bug (19:30–20:30) | M5 & draf Misi 2 selesai |
| **Hari 6** *(Sab, 3 Jan)* | **Misi 5 (M6):** kerjakan **1 fitur manual tanpa AI**, commit sendiri (08:30–10:30) | Uji banding **Chatbot vs Agen** dengan prompt awal identik (13:30–15:15) + screenshot (15:45–17:00) | Rapikan log kesalahan AI ≥ 3 + persiapan penjelasan kode (19:30–21:00) | Fitur manual & tabel banding selesai |
| **Hari 7** *(Min, 4 Jan)* | Audit Lighthouse + uji manual seluruh checklist `PRD.md` §10 (09:00–11:00) | Susun & ekspor laporan PDF (maks. 8 halaman) + push repo GitHub (13:30–16:30) | Cek akhir checklist pengumpulan (19:30–20:30) | Paket tugas siap dikumpulkan |

**Cek kelayakan rencana awal:**
- Tidak ada bentrok dengan slot kegiatan tetap (tidur, ibadah, makan, istirahat).
- Setiap sesi fokus ≤ 2,5 jam dan selalu diikuti jeda.
- Ada ruang santai malam tahun baru (Hari 3) dan pagi santai (Hari 4).

---

## 3. Perubahan Mendadak (Hari ke-3) & Jadwal Revisi

**Skenario perubahan mendadak:** Pada **Hari ke-3 (Rabu, 31 Des)**, slot siang–sore (13:00–17:30) hilang karena agenda keluarga mendadak, dan pada **Hari ke-4 (Kamis, 1 Jan)** kondisi fisik lelah sehingga hanya bisa fokus setengah hari (maks. 2 jam di sore hari).

**Aturan revisi:**
1. Kegiatan tetap (ibadah, makan, tidur) **tidak boleh dihapus**.
2. Beban Misi 3 (uji TickTick) dan Misi 5 (M4 PWA) digeser ke Hari 4 sore dan Hari 5 siang tanpa melampaui 2 jam/sesi.
3. Tugas prioritas rendah (rapikan catatan ekstra) dipangkas; target wajib (Misi 5 + fitur manual + uji banding + bukti Misi 1–3) tetap selesai di Hari 7.

### Jadwal Revisi (Hari 3 – Hari 7)

| Hari | Perubahan dari Rencana Awal | Jadwal Revisi | Dampak & Mitigasi |
|---|---|---|---|
| **Hari 3** *(Rab, 31 Des)* | Siang–sore 13:00–17:30 terpakai agenda keluarga | **08:30–11:00:** Misi 5 (M3) tema & modal fix. **13:00–17:30:** Agenda keluarga. **Malam:** istirahat penuh | Uji TickTick dipindah ke Hari 4 sore |
| **Hari 4** *(Kam, 1 Jan)* | Energi turun; kurangi beban pagi | **Pagi:** istirahat total. **14:00–15:15:** Uji gratis TickTick + catat koreksi Misi 3 (75 mnt). **15:45–16:45:** Misi 5 (M4) PWA manifest/SW (60 mnt). **Malam:** istirahat | Baca 5 sumber Misi 2 dipindah ke Hari 5 pagi/siang |
| **Hari 5** *(Jum, 2 Jan)* | Padatkan baca sumber & integrasi push | **08:30–10:30:** Misi 5 (M5) pengingat & Web Push. **10:45–11:45:** Buka & cek 5 sumber Misi 2. **13:30–15:15:** Tulis ringkasan Misi 2 (2 hal). **15:45–17:00:** Uji push lokal & Pest | Tetap ada jeda 15 mnt + istirahat 12:00–13:30 |
| **Hari 6** *(Sab, 3 Jan)* | Tetap sama dengan sedikit buffer | **08:30–10:30:** **1 fitur manual tanpa AI** + commit sendiri. **13:30–15:15:** Uji banding Chatbot vs Agen. **15:45–17:00:** Screenshot bukti & log kesalahan AI | Buffer 19:30–21:00 untuk revisi jika ada bug |
| **Hari 7** *(Min, 4 Jan)* | Tetap sebagai hari verifikasi & pengumpulan | **09:00–11:00:** Uji manual checklist + audit Lighthouse. **13:30–16:30:** Finalisasi PDF (≤ 8 hal) & push GitHub. **19:30–20:30:** Pemeriksaan akhir | Tidak ada perubahan tenggat pengumpulan |

---

## 4. Tabel Rencana vs Kegiatan Nyata (`[ISI ANDA SETIAP MALAM]`)

> **Penting:** Isi tabel ini dari kegiatan yang **benar-benar Anda jalani**. Jangan biarkan AI mengarang data realisasi.

| Hari | Kegiatan Terencana | Jam Rencana | Terlaksana? (ya/sebagian/tidak) | Jam Nyata | Alasan Selisih |
|---|---|---|---|---|---|
| Hari 1 | | | | | |
| Hari 2 | | | | | |
| Hari 3 | | | | | |
| Hari 4 | | | | | |
| Hari 5 | | | | | |
| Hari 6 | | | | | |
| Hari 7 | | | | | |

### Ringkasan Analisis Akhir (`[ISI ANDA]`)
- **Persentase kegiatan terlaksana penuh:** `___%` (`___ / 7` hari)
- **2–3 pola penyebab selisih utama:**
  1. `[ISI ANDA]`
  2. `[ISI ANDA]`
- **Apakah jadwal awal buatan AI cenderung terlalu optimis?** `[ISI ANDA — jelaskan dengan contoh dari tabel di atas]`
- **Apa yang Anda ubah pada rencana berikutnya:** `[ISI ANDA]`
