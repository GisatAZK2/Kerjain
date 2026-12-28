# ANALISIS — Task Tracker Pribadi (Kerjain) & Eksplorasi AI Agent

> **Tanggal riset:** 28 Des 2026. Harga, fitur, dan versi di bawah berasal dari hasil pencarian web pada tanggal itu; banyak yang berubah cepat. **Verifikasi di halaman resmi sebelum dipakai di laporan.**
> **Penting:** riset ini berasal dari *cuplikan* hasil pencarian, bukan dari membuka tiap halaman penuh. Tugas Anda (Misi 2 dan 3) menuntut **5 sumber dibuka dan dicek** dan **2 platform dicoba sendiri** — dokumen ini titik awal, bukan penggantinya.
> **Kejujuran:** draf ini disusun dengan bantuan Claude (Anthropic); sebutkan di laporan.
> Dokumen pendamping: `PRD.md`, `ai/agents.md`.

---

## 0. Ringkasan eksekutif

1. **Tugas:** PDF "Eksplorasi AI Agent dengan Muse atau AI Agent lain" meminta Misi 5 (task tracker yang berjalan, **wajib pakai agen**) ditambah misi pilihan, dengan bukti kerja nyata dan tabel perbandingan chatbot vs agen.
2. **Ada ketidakkonsistenan di PDF:** "kerjakan tiga misi" dan "Pilih 3" vs daftar pengumpulan "hasil dua misi pilihan". Rencana ini mengambil **4 misi** (5 + 1 + 2 + 3) sebagai batas atas. **Tanyakan ke dosen** apakah totalnya 3 atau 4.
3. **Pasar sudah padat.** Todoist, TickTick, Notion, Microsoft To Do, dan Motion mencakup pencatatan, pengingat, dan AI. Kerjain **tidak akan menang di jumlah fitur**; nilainya ada pada fokus sempit (catat → hari ini → diingatkan), kepemilikan data, bahasa Indonesia, dan identitas visual neobrutalism. Itu cukup untuk tujuan tugas ini.
4. **Stack yang diminta layak dan terkini:** Laravel 13 + Inertia v3 + React 19 + Tailwind v4 + HeroUI v3 + PWA. Risiko terbesar bukan di stack, melainkan di **pengingat**: push di iOS hanya bekerja jika aplikasi dipasang di Layar Utama, dan pengiriman butuh cron + queue yang aktif.
5. **Muse** (agen pribadi Meta, diluncurkan 8 Sep 2026) awalnya **hanya di AS dan untuk usia 18+**. Kemungkinan besar Anda perlu **Jalur B**; setujui agen pilihan dengan dosen sebelum mulai.
6. **Urutan kerja yang disarankan:** mulai **Misi 1 di hari pertama** (butuh 7 hari data nyata), kerjakan Misi 5 sebagai jalur utama, dan jalankan Misi 3 dan 2 lebih awal karena hasilnya memberi bahan PRD.

---

## 1. Membaca tugas

### 1.1 Apa yang diminta PDF
- Pakai agen AI (Muse atau lainnya) untuk **pekerjaan nyata**, lalu **periksa kebenaran dan kelayakan hasilnya**.
- **Satu tema** untuk semua misi; tulis **5 kebutuhan pengguna sebelum membuka AI**.
- Prompt awal memuat **tujuan, batasan, kriteria selesai**; minta **rencana dulu** dan koreksi; baca setiap **izin**; catat kesalahan; simpan prompt/screenshot sejak awal.
- Percobaan banding: **prompt yang sama** ke chatbot dan ke agen → tabel 6 baris (waktu, jumlah prompt, error, kebutuhan terpenuhi, campur tangan, tindakan AI sendiri) + paragraf pilihan.
- Kumpulkan: laporan PDF (maks. 8 halaman di luar lampiran), repo GitHub Misi 5, hasil misi pilihan, lampiran log prompt + screenshot.
- Setelah liburan sebagian mahasiswa **diminta menjelaskan kode dan keputusan langsung**.

### 1.2 Akses agen

| Jalur | Syarat | Catatan |
|---|---|---|
| **A — Muse** | Usia 18+, berada di negara tempat Muse resmi tersedia (mis. AS), akun aktif di muse.ai; paket gratis cukup | Peluncuran awal AS: iOS, Android, web (muse.ai), WhatsApp |
| **B — Agen lain** | Tidak memenuhi syarat A; agen resmi yang tersedia di wilayah Anda **dan disetujui dosen** | Misi 5 tetap wajib memakai *agen* (bukan sekadar chat) |

Fakta tentang Muse dari sumber (Meta, Axios, TechCrunch, ABC News):
- Agen pribadi yang berjalan di **mesin virtual khusus** di cloud Meta dengan browser bawaan yang terlihat pengguna; lanjut bekerja setelah aplikasi ditutup.
- Agen terpisah bernama **Sentinel** menyetujui apa pun yang keluar ke internet dan meminta izin pengguna bila perlu.
- Mampu mengirim email, memesan perjalanan, mengisi formulir, dan **checkout lewat Link by Stripe** → relevan dengan aturan tugas: **jangan menyetujui transaksi apa pun**.
- Paket: gratis dengan batas mingguan yang tidak dipublikasikan (pemakaian dihitung dalam *Muse tokens*, bukan jumlah pesan); Power $20/bln = 500 juta token/minggu; Maximum $100/bln = 3 miliar token/minggu.
- Dipasarkan untuk usia 18+ dan awalnya hanya di AS.

### 1.3 Pemetaan misi (penomoran PDF)

| Rencana Anda | No. PDF | Wajib | Hasil | Bukti kerja Anda | Catatan waktu |
|---|---|---|---|---|---|
| AI Productivity Agent | **5** | ✔ | Task tracker berbasis web yang berjalan | Repo GitHub + 1 fitur yang Anda ubah **tanpa AI** | Jalur utama |
| AI Personal Assistant | **1** | | Jadwal 7 hari + revisi | Rencana dibandingkan dengan kegiatan nyata | **7 hari** — mulai hari 1 |
| AI Research Assistant | **2** | | Mini Research Report 2 halaman | 5 sumber dibuka dan dicek | Cepat; bahannya ada di §4 |
| AI Web Researcher | **3** | | Comparison Report 5 platform | 2 platform dicoba sendiri | Cepat; bahannya ada di §3 |

---

## 2. Tema, pengguna, dan 5 kebutuhan

**Tema:** pencatatan aktivitas pribadi (task tracker web) + pengingat, izin notifikasi, setup awal (nama), penyimpanan ke database, login, PWA.
**Pengguna:** mahasiswa/pekerja muda yang mengelola aktivitas pribadi dari ponsel dan laptop.

**Lima kebutuhan (draf — konfirmasi atau ubah sebelum membuka AI):**

| # | Kebutuhan | Kenapa penting |
|---|---|---|
| K1 | Catat aktivitas cepat (≤ 10 detik) | Pencatatan yang ribet ditinggalkan |
| K2 | Diingatkan sebelum tenggat lewat notifikasi | Inti masalah "lupa" |
| K3 | Lihat tugas hari ini dan minggu ini | Menentukan prioritas harian |
| K4 | Data aman, tidak hilang, lintas perangkat setelah login | Kepercayaan pada alat |
| K5 | Nyaman di ponsel dan di mata (PWA, mode gelap) | Dipakai tiap hari, sering malam |

Sarankan melakukan **wawancara singkat** ke 1–2 orang (atau jelaskan sumber kebutuhan jika dari diri sendiri) agar kebutuhan bukan sekadar asumsi.

---

## 3. Riset 5 aplikasi yang sudah ada (bahan Misi 3)

Pemilihan: dua "pengelola tugas murni" (Todoist, TickTick), satu "ruang kerja serba bisa" (Notion), satu "pengingat gratis dari ekosistem besar" (Microsoft To Do, dengan Google Tasks sebagai catatan), dan satu "penjadwal otomatis berbasis AI" (Motion). Itu mencakup spektrum dari sederhana ke agentik.

### 3.1 Tabel perbandingan

| Kriteria | **Todoist** | **TickTick** | **Notion** | **Microsoft To Do** (≈ Google Tasks) | **Motion** |
|---|---|---|---|---|---|
| Jenis | Pengelola tugas | Tugas + kalender + kebiasaan + Pomodoro | Ruang kerja/dokumen/database | Daftar tugas sederhana | Penjadwal otomatis AI + proyek |
| Harga (individu) | Gratis; Pro ±$5/bln ditagih tahunan ($60/thn), ±$7 bila bulanan | Gratis; Premium ±$35.99/thn atau ±$2.99/bln | Gratis (percobaan Notion AI); fitur agen di paket Business | Gratis | ±$29/bln (tahunan) – ±$49/bln (bulanan), tanpa paket gratis |
| Pengingat | Gratis: pengingat otomatis saat tugas punya tanggal+jam; **kustom, berbasis waktu/lokasi, berulang = Pro** | Ada, termasuk di gratis; Premium menambah (mis. lokasi, lebih banyak per tugas) | Bukan fokus utama (penilaian — verifikasi sendiri) | Ada, sederhana | Lewat penjadwalan otomatis ke kalender |
| AI | AI Assist di Pro; voice capture (Ramble) di gratis | Lebih terbatas dibanding Todoist menurut ulasan | Notion AI; **Custom Agents** (berbasis kredit) di paket tinggi | Tidak menonjol | **Inti produk**: auto-scheduling, AI chat |
| Platform | Web, iOS, Android, desktop, ekstensi | Web, mobile, desktop | Web, mobile, desktop | Web, mobile, desktop (To Do); Gmail/Calendar (Tasks) | Web, mobile |
| Kekuatan | Input bahasa natural, integrasi sangat banyak, bersih | Semua-dalam-satu murah (kalender, kebiasaan, Pomodoro) | Sangat fleksibel (database, subtugas, dependensi) | Gratis, terintegrasi ekosistem | Menyusun jadwal harian otomatis dan menggeser ulang bila rencana berubah |
| Kelemahan | Batas paket gratis (5 proyek, 3 filter); harga naik Des 2025 | Batas daftar/tugas di paket gratis; integrasi lebih sedikit | Butuh setup; tidak dirancang khusus untuk pelacakan tugas | Fitur dasar; Google Tasks tanpa berbagi native | Mahal; ulasan campuran soal kenaikan harga dan fitur membengkak |
| Celah untuk Kerjain | Pengingat lanjutan berbayar | Tampilan seragam | Kompleks untuk catatan cepat | Tanpa identitas/kustomisasi | Harga, kompleksitas |

### 3.2 Catatan per aplikasi
- **Todoist** — Halaman FAQ resmi menunjukkan *pengingat otomatis* (tugas dengan tanggal+jam) tersedia di semua paket, sedangkan pengingat **kustom, berbasis waktu, lokasi, dan berulang** hanya di Pro. Beberapa ulasan pihak ketiga menyebut "pengingat dikunci di Pro" — itu kemungkinan merujuk pada jenis lanjutan; periksa langsung. Harga: angka berbeda antar sumber ($4/$5/$7), dan satu sumber menyebut kenaikan harga Des 2025.
- **TickTick** — Nilai jual: kalender bawaan, Pomodoro, dan pelacak kebiasaan dalam satu aplikasi; ulasan membandingkan: Todoist unggul di AI/integrasi, TickTick unggul di harga dan fitur bawaan. Batas gratis yang dilaporkan: ±9 daftar dan ±99 tugas per daftar (cek ulang).
- **Notion** — Paket gratis termasuk database dengan subtugas dan dependensi serta Notion Calendar; *Notion Agent* dan *Custom Agents* ada di paket Business, dengan penagihan berbasis kredit untuk agen khusus.
- **Microsoft To Do / Google Tasks** — Keduanya gratis; Microsoft To Do mendukung berbagi daftar dasar antar akun Microsoft, Google Tasks tidak punya berbagi native. Pilihan biasanya mengikuti ekosistem (Outlook vs Gmail).
- **Motion** — Auto-scheduler menempatkan tugas ke kalender dan menggesernya saat prioritas berubah; ekspansi ke dokumen, lembar kerja, notulen rapat; sentimen pengguna 2026 dilaporkan campuran (harga, "feature bloat").

### 3.3 Dua platform yang disarankan dicoba sendiri (syarat Misi 3)
**Todoist (paket gratis)** dan **TickTick (paket gratis)** — keduanya punya paket gratis, cukup untuk menguji pencatatan, pengingat, dan batasnya. **Jangan berlangganan.** Catat: waktu sampai tugas pertama, apakah pengingat benar-benar muncul, dan batas gratis yang Anda temui. Bandingkan dengan klaim AI.

### 3.4 Implikasi untuk PRD
- Pertahankan **lingkup sempit**: catat cepat, filter tanggal, pengingat.
- Pengingat (yang berbayar/terbatas di Todoist) adalah fitur inti Kerjain tanpa biaya.
- Diferensiasi: identitas neobrutalism, bahasa Indonesia, data milik sendiri, *self-hostable*.
- **Jangan mengklaim** lebih baik dari aplikasi di atas; klaim yang jujur: "versi kecil, gratis, dan bisa dipelajari/dimodifikasi".

---

## 4. Riset teknologi (bahan Misi 2)

### 4.1 Peta teknologi

| Teknologi | Status (per sumber) | Relevansi | Catatan keputusan |
|---|---|---|---|
| **Laravel 13** | Rilis 2026; minimal PHP 8.3 menurut ringkasan rilis; Laravel AI SDK dilaporkan stabil bersama rilisnya (blog Laravel menyebut beta pada Feb 2026 — cek status terkini) | Backend | Banyak starter kit komunitas meminta PHP 8.4–8.5; cek PHP lokal |
| **Starter kit React resmi** | Berbasis Inertia + React 19 + Tailwind 4 + shadcn/ui (docs 13.x yang saya lihat menyebut Inertia 2 dan berlabel "upcoming" — mungkin usang) | Auth + fondasi | **Cek `composer.json` kit saat `laravel new`** |
| **Inertia.js v3** | Stabil sejak akhir Mar 2026; tanpa Axios, SSR di mode dev tanpa server Node terpisah, optimistic updates, hook `useHttp`; butuh PHP 8.2+, Laravel 11+, React 19+ | Jembatan Laravel↔React | Ada breaking changes (ESM-only, API diubah namanya) |
| **React 19 + TypeScript** | Dipakai kit resmi | UI | — |
| **Tailwind CSS v4** | Wajib untuk HeroUI v3 | Styling | Konfigurasi berbasis CSS |
| **HeroUI v3** | Rilis Mar 2026: tulis ulang total; 75+ komponen; React Aria + Tailwind v4; theming CSS variable (OKLCH); API compound; tanpa Provider | Komponen + layout | Cocok untuk skin neobrutalism lewat token |
| **Komponen neobrutalism** | neobrutalism.dev (berbasis shadcn/ui), BoldKit (shadcn, Tailwind v4, mode gelap, ±45 komponen), Brutx, dll. | Alternatif/inspirasi | Berbasis shadcn → beda sistem dengan HeroUI |
| **PWA (manifest + service worker)** | Standar web; dukungan push luas | Installable + offline | Service worker hanya HTTPS/`localhost` |
| **Web Push** | Chrome/Firefox/Edge; Safari iOS/iPadOS 16.4+ **hanya untuk web app di Layar Utama**, izin harus lewat gestur pengguna | Pengingat | Kendala utama platform |
| **`laravel-notification-channels/webpush`** | Paket populer (jutaan instal); trait `HasPushSubscriptions`; kunci VAPID via `php artisan webpush:vapid` | Pengiriman push | Integrasi dengan sistem Notification Laravel |
| **`vite-plugin-pwa`** | Berbasis Workbox; dokumentasinya sendiri menyatakan integrasi dengan Laravel rumit (direktori `public`, `buildBase`/`outDir`, entrypoint Blade); ada paket komunitas Laravel 13 + Inertia v3 | Opsi PWA | Kami pilih SW tulis tangan di v1 |
| **Laravel AI SDK** | Paket first-party (v1.x); agen sebagai kelas PHP dengan tools, keluaran terstruktur, streaming, dukungan banyak penyedia; ada *human-in-the-loop tool approval* | Fase 2 (quick-add AI) | WebSearch/WebFetch bergantung penyedia |
| **API pencarian untuk agen** | Tavily (1.000 kredit gratis/bln; kesepakatan akuisisi oleh Nebius diumumkan Feb 2026), Exa, Brave (paket gratis dihentikan per beberapa sumber), Perplexity Search API (±$5/1.000), Gemini grounding (gratis 5.000/bln hanya di tier berbayar) | Hanya bila membangun peneliti web sendiri | Tidak perlu untuk MVP |

### 4.2 Temuan kunci

**(a) Web Push di PWA**
- Safari iOS/iPadOS mendukung Web Push sejak **16.4** untuk *web app yang ditambahkan ke Layar Utama*; permintaan izin harus dipicu **gestur pengguna** (mis. tombol) dan `subscribe` dipanggil langsung dari handler gestur itu. Apple juga menyebut perlunya service worker yang menangani push.
- Konsekuensi desain (di PRD FR-07): jangan minta izin otomatis; tampilkan panduan "Tambah ke Layar Utama" untuk iOS; sediakan **kotak masuk notifikasi dalam aplikasi** sebagai cadangan.

**(b) Pengiriman di Laravel**
- Pakai sistem Notification Laravel dengan kanal `webpush` (+ `database`). Kunci VAPID publik diteruskan ke JS (mis. meta tag), kunci privat tetap di `.env`.
- Pengingat butuh **scheduler (cron per menit) + queue worker**. Ini sering terlewat di hosting murah; dokumentasikan.
- Browser mengizinkan push di `localhost` tanpa HTTPS → demo tetap bisa lokal.

**(c) Integrasi PWA dengan Laravel**
- Vite membangun ke direktori berbeda dari `public/` Laravel dan `laravel-vite-plugin` menambah lapisan konfigurasi → `vite-plugin-pwa` butuh penyesuaian (sumber: panduan vite-pwa untuk Laravel). Untuk satu penangan `push` + cache sederhana, `public/sw.js` tulis tangan lebih mudah dijelaskan.

**(d) HeroUI v3 + neobrutalism**
- HeroUI v3: API compound (`Card.Header`), `onPress`, tanpa Provider, hanya Tailwind v4; token lewat CSS variable. Itu cocok dengan strategi "override token + className" untuk tampilan neobrutalism.
- Kit Laravel resmi memakai shadcn/ui. Mencampur dua sistem komponen menambah beban; solusinya wrapper `brut/*` dan penggantian bertahap. **Alternatif cadangan:** kit neobrutalism berbasis shadcn (neobrutalism.dev/BoldKit) dengan pola layout ala HeroUI.
- Neobrutalism punya jebakan kontras: putih di atas biru `#4D7CFF` ±3.7:1 (gagal 4.5:1, perhitungan kasar). Aturan: teks di atas warna aksen = hitam. Mode gelap butuh bayangan berwarna karena bayangan hitam tak terlihat di latar hitam.

**(e) Agen AI di dalam produk**
- Laravel AI SDK memudahkan agen berbasis kelas dengan *tools* dan skema keluaran. Untuk keamanan: agen hanya **mengusulkan**, pengguna **menyetujui**, penyimpanan lewat validasi yang sama. Ini ditunda ke Fase 2 agar MVP tidak bergantung pada kunci API berbayar.

### 4.3 Draf Mini Research Report (kerangka 2 halaman untuk Misi 2)
Topik: **"Pengingat berbasis Web Push pada PWA dengan Laravel."**
1. **Latar** — kenapa pengingat web dan bukan aplikasi native (satu basis kode, tanpa toko aplikasi).
2. **Cara kerja** — izin → `subscribe` (VAPID) → simpan endpoint → server kirim lewat push service → service worker `push` → `showNotification`.
3. **Batasan platform** — iOS 16.4+ & Layar Utama, gestur pengguna, HTTPS, izin yang ditolak sulit dipulihkan.
4. **Implementasi Laravel** — paket webpush, scheduler per menit, queue, pencegahan kiriman ganda.
5. **Rekomendasi** — kotak masuk dalam aplikasi sebagai cadangan; panduan pemasangan iOS; uji di perangkat nyata.

**Daftar 5 sumber untuk dibuka dan dicek (centang setelah Anda baca sendiri):**
- [ ] Apple Developer — *Sending web push notifications in web apps and browsers* — https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers
- [ ] WebKit — *Web Push for Web Apps on iOS and iPadOS* — https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/
- [ ] Packagist — `laravel-notification-channels/webpush` — https://packagist.org/packages/laravel-notification-channels/webpush
- [ ] Laravel News — *Laravel Web Push Notifications* — https://laravel-news.com/laravel-web-push-notifications
- [ ] Vite PWA — *Laravel* — https://vite-pwa-org.netlify.app/frameworks/laravel

---

## 5. Keputusan dan alasannya

| # | Keputusan | Alasan | Alternatif | Kapan ditinjau ulang |
|---|---|---|---|---|
| D1 | Laravel 13 + Inertia + React, starter kit resmi | Memenuhi permintaan; auth siap; ekosistem terkini | Livewire (bukan permintaan) | Jika versi kit bentrok dengan PHP lokal |
| D2 | HeroUI v3 sebagai komponen, skin neobrutalism via token | Memenuhi "layout hero ui"; theming CSS variable fleksibel | Kit neobrutalism berbasis shadcn | Jika bentrok gaya > 1 hari kerja |
| D3 | `public/sw.js` tulis tangan | Sederhana, mudah dijelaskan, hindari friksi vite-pwa+Laravel | `vite-plugin-pwa` injectManifest | Jika perlu precache otomatis |
| D4 | Pengingat sebagai baris tabel + scheduler per menit | Mudah diuji; tanpa job tertunda per pengingat | Job `delay()` per pengingat | Jika skala besar |
| D5 | Web Push + kotak masuk dalam aplikasi | Cadangan bila push ditolak/iOS belum terpasang | Hanya push | — |
| D6 | UTC di DB + `users.timezone` | Benar untuk "hari ini" per pengguna | Waktu server | — |
| D7 | AI di dalam produk ditunda ke Fase 2 | Hindari ketergantungan kunci API berbayar; fokus bukti Misi 5 | Quick-add AI di MVP | Setelah MVP stabil |
| D8 | SQLite dev, MySQL/PostgreSQL produksi | Cepat dimulai; mudah dipindah | — | Bila dosen menetapkan DB |

---

## 6. Rencana empat misi

| Misi | Rencana singkat | Bukti | Risiko utama | Mitigasi |
|---|---|---|---|---|
| **5 — Productivity Agent** | Milestone M0–M6 (`PRD.md` §12); satu prompt = satu milestone; rencana dulu | Repo, log, 1 fitur manual, tabel chatbot vs agen | Hasil tampak jalan tapi salah; batas gratis agen | Uji Pest; baca setiap diff; agen cadangan |
| **1 — Personal Assistant** | Jadwal 7 hari → picu perubahan mendadak hari 3–4 → revisi → jalani → tabel rencana vs nyata | Screenshot jadwal awal + revisi; tabel | Lupa mengisi tabel harian | Isi tiap malam (5 menit); pengingat di Kerjain |
| **2 — Research Assistant** | Topik §4.3; minta daftar sumber dulu; buka 5 sumber sendiri | Tabel verifikasi sumber | AI mengutip sumber yang tidak ada/tidak cocok | Cocokkan klaim ↔ halaman asli |
| **3 — Web Researcher** | Tabel §3 sebagai awal; coba Todoist + TickTick gratis | Screenshot pemakaian + tabel koreksi | Harga usang | Cek halaman resmi; catat tanggal akses |

**Percobaan chatbot vs agen (Misi 5):** definisikan ukuran *sebelum* mulai (di `ai/agents.md` §8.3) supaya perbandingan adil, dan gunakan **prompt awal identik**.

**Fitur manual tanpa AI:** pilih yang kecil namun bermakna (lencana prioritas berwarna dengan label teks, atau filter "Minggu ini"). Anda harus bisa menjelaskan tiap barisnya.

---

## 7. Risiko dan mitigasi (ringkas)

| Risiko | Tingkat | Mitigasi |
|---|---|---|
| Muse tidak bisa diakses (AS, 18+) | Tinggi bagi non-AS | Jalur B; minta persetujuan dosen |
| Push di iOS | Sedang | Panduan Layar Utama; kotak masuk dalam aplikasi |
| Cron/queue tidak aktif di hosting | Sedang | Dokumentasi; demo lokal; perintah manual |
| Bentrok HeroUI vs shadcn | Sedang | Wrapper `brut/*`; fallback kit neobrutalism |
| Ketidakcocokan versi (PHP/Inertia) | Sedang | Cek `composer.json` kit sejak M0 |
| Agen menyetujui aksi berisiko (transaksi, email) | Tinggi dampaknya | Aturan di `ai/agents.md` §3; baca setiap izin; akun khusus |
| Klaim/harga dari AI tidak akurat | Sedang | Verifikasi di sumber resmi; catat tanggal |
| Waktu terbatas (liburan) | Sedang | Prioritas: Misi 5 → 3 → 2; Misi 1 berjalan di latar |

---

## 8. Asumsi, batasan, dan yang belum terverifikasi

- **Tenggat** pengumpulan tidak ada di PDF yang dibaca.
- **Jumlah misi** (3 vs 4) ambigu (§0).
- **Harga dan paket** bervariasi antar sumber dan cepat berubah (Todoist, Motion, TickTick); angka di §3 adalah indikasi.
- **Penilaian "Bukan fokus utama pengingat" pada Notion** adalah penilaian analis, bukan fakta yang diverifikasi.
- **Versi starter kit resmi** (Inertia 2 vs 3) belum dipastikan; docs yang saya lihat mungkin usang.
- **Nama dan ketersediaan komponen HeroUI** belum diperiksa satu per satu; verifikasi di dokumentasi.
- **Angka kontras** adalah perhitungan kasar; verifikasi dengan alat.
- **Batas gratis Muse** tidak dipublikasikan Meta; angka "±100 juta token" adalah laporan penguji, bukan resmi.
- **Dukungan penyedia untuk WebSearch/WebFetch di Laravel AI SDK** dilaporkan berbeda antar sumber (hanya relevan Fase 2).
- Saya tidak mencoba aplikasi atau Muse secara langsung; tidak ada klaim pengalaman pakai.
- Penafsiran **"layout hero ui"** = HeroUI + hero section pada beranda (PRD Q6).

---

## 9. Sumber

**Tugas & Muse**
- Meta — Introducing Muse: https://about.fb.com/newsroom/introducing-muse-personal-ai-agent/
- Axios — Meta debuts Muse (8 Sep 2026): https://axios.com/2026/09/08/meta-debuts-muse-personal-ai-agent
- TechCrunch — Meta debuts its Muse AI agent: https://techcrunch.com/2026/09/08/meta-debuts-its-muse-ai-agent-will-consumers-trust-it/
- ABC News/AP — usia 18+ & AS: https://abcnews.com/amp/Technology/wireStory/meta-launches-personal-ai-agent-muse-emphasizes-safety-136284133
- Meta Help — About Muse subscriptions: https://www.meta.com/help/subscriptions/1021145227643680/

**Aplikasi pembanding**
- Todoist pricing: https://todoist.com/pricing · FAQ paket: https://www.todoist.com/help/articles/todoist-plans-pricing-and-billing-faq-Vq2z0HWL6 · Morgen (harga/kenaikan Des 2025): https://morgen.so/blog-posts/todoist-pricing
- TickTick — GetApp: https://www.getapp.com/collaboration-software/a/ticktick/ · ClickUp review: https://clickup.com/learn/?p=71010 · Todoist vs TickTick: https://www.asianefficiency.com/task-management/todoist-vs-ticktick/
- Notion AI & agen: https://www.notion.com/product/ai · https://www.notion.com/blog/introducing-custom-agents
- Microsoft To Do vs Google Tasks: https://2sync.com/blog/microsoft-to-do-vs-google-tasks · https://tasksboard.com/blog/google-tasks-vs-microsoft-to-do
- Motion: https://www.capterra.com/p/214264/Motion/ · https://www.morgen.so/blog-posts/motion-review · https://www.lindy.ai/blog/motion-app-pricing

**Teknologi**
- Laravel 13 (ringkasan): https://dev.to/acquaintsoft/laravel-13-whats-new-and-what-changed-mig
- Starter kits Laravel: https://laravel.com/docs/13.x/starter-kits
- Inertia v3: https://laravel-news.com/inertia-3-0-0 · https://inertiajs.com/docs/v3/getting-started/upgrade-guide
- Laravel AI SDK: https://laravel.com/docs/ai-sdk · https://laravel.com/php/ai/sdk.md · web tools: https://dev.to/juststevemcd/give-your-laravel-ai-agent-real-time-web-knowledge-478h
- HeroUI v3: https://heroui.com/docs/react/releases/v3-0-0 · https://heroui.com/llms.txt · prompt sistem AI: https://raw.githubusercontent.com/heroui-inc/heroui/HEAD/prompts/heroui-system-prompt.md
- Neobrutalism: https://neobrutalism.dev/ · https://github.com/ANIBIT14/boldkit
- Web Push: https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers · https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/ · https://packagist.org/packages/laravel-notification-channels/webpush · https://laravel-news.com/laravel-web-push-notifications
- PWA + Laravel: https://vite-pwa-org.netlify.app/frameworks/laravel
- API pencarian agen: https://dupple.com/learn/best-search-apis-for-ai-agents · https://ai.google.dev/gemini-api/docs/pricing
