# In Her Cycle: Know Your Own Normal — Ladies & Gentlewomen

**Cycle Literacy & Decision Program (Kohor Hybrid 6 Minggu)** oleh **Ladies & Gentlewomen (`@oh.hiiladies`)**.

> *"Dalam 6 minggu, kamu bisa membaca pola siklusmu sendiri, tahu kapan variasinya masih normal, dan tahu kapan serta ke siapa harus memeriksakan diri."*

## Fitur Utama
- **Pekan 0 Onboarding & Persetujuan Privasi**: Pemilihan jalur (*Dasar* / *Pendalaman*), fokus kebutuhan, preferensi jadwal live (≤60 menit), serta persetujuan kebijakan tanpa diagnosis & privasi data lokal (UU PDP No. 27/2022).
- **Siklusku & Analisis *"Normal gak ya?"***: Tracker multi-siklus yang membandingkan frekuensi, durasi haid, keteraturan sesuai kelompok usia, dan tanda bahaya terhadap rujukan **FIGO 2018** vs **ACOG 2015** secara transparan.
- **Kurikulum 6 Minggu (M1–M6) + Pre/Post-Test**: 10 soal evaluasi identik, kuis Mitos vs Fakta, 6 studi kasus nyata dianonimkan, skenario keputusan tanda bahaya, perencana menu bahan lokal 7 hari, builder skrip 3 kalimat pembuka, jalur privat fase hidup (KB/fertilitas, HPV dewasa, usia 40-an, pengenalan PMOS/kista), serta 3 keputusan penutup di tiap modul (**Amati · Ubah Kebiasaan · Periksa**).
- **Fact-check Corner & Register Sumber**: Kerangka 4 kriteria sumber (*Siapa · Bukti · Tanggal · Kepentingan*) dan tabel transparansi bukti ilmiah vs kepercayaan tradisional.
- **Jalur Opsional · Perspektif Spiritual**: Simulasi pemetaan darah wanita (Fikih Haid & Istihadhah) dengan jembatan catatan keselamatan klinis.
- **Kartu Konsultasi & Jalur Rujukan**: Generator Kartu Konsultasi Pribadi (siap salin & cetak PDF) beserta peta layanan publik (**Puskesmas / JKN-BPJS**), Bidan 1:1, Dokter SpOG, dan Psikolog Klinis.
- **Ruang Aman**: Formulir pertanyaan anonim dengan deteksi otomatis kata kunci tanda bahaya, jadwal sesi live ≤60 menit + rekaman/notulen, rencana kebiasaan 30 hari & Habit Buddy, serta Poll Reaksi 3 pertanyaan.

## Menjalankan Secara Lokal

Prasyarat: **Node.js** (disarankan v20+).

```bash
npm install
npm run dev
```

Buka `http://localhost:3000/` di browser.

### Perintah Lainnya
- `npm run lint` — TypeScript typecheck (`tsc --noEmit`)
- `npm test` — Menjalankan unit test logika siklus & deteksi tanda bahaya
- `npm run build` — Build produksi Vite ke folder `dist/`

## Memindahkan ke Google AI Studio (Build Mode)

1. Buat repositori baru di GitHub (Public atau Private).
2. Hubungkan dan push proyek ini:
   ```bash
   git remote add origin https://github.com/USERNAME/NAMA-REPO.git
   git push -u origin main
   ```
3. Buka **Google AI Studio → Build**, klik **`+` → Import from GitHub**, lalu pilih repositori tersebut.
