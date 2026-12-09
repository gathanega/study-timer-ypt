# Nadi — Study with intention

Aplikasi penghitung waktu belajar berbasis web untuk membantu pelajar dan mahasiswa membangun ritme belajar yang konsisten. Nadi terinspirasi dari pola kegunaan YPT—timer fokus, target harian, statistik, subjek, streak, dan lingkaran belajar—dengan visual dark editorial yang lebih tenang.

## Fitur

- Timer fokus 25 menit.
- Istirahat pendek 5 menit dan istirahat panjang 15 menit.
- Mulai, jeda, reset, dan shortcut keyboard `Space`.
- Pilih subjek yang sedang dipelajari.
- Tambah subjek baru.
- Target belajar harian yang dapat diubah.
- Progress waktu belajar dan sisa target.
- Statistik konsistensi 7 hari.
- Ringkasan waktu per subjek.
- Streak belajar.
- Leaderboard teman berbasis data demo.
- Notifikasi suara saat sesi selesai.
- Data tersimpan otomatis di browser melalui `localStorage`.
- Responsive untuk desktop dan mobile.
- Dukungan `prefers-reduced-motion`.

## Preview

Dashboard utama Nadi berisi timer fokus, target harian, papan ritme subjek, statistik mingguan, dan lingkaran belajar dalam satu layar.

## Isi repository

- `index.html` — halaman dan struktur aplikasi.
- `styles.css` — tema visual, layout, responsive, dan motion.
- `app.js` — logika timer, state, persistence, statistik, dan interaksi.
- `robots.txt` — aturan crawler dasar.

## Menjalankan lokal

Tidak membutuhkan Node.js, framework, atau dependency tambahan.

```bash
git clone https://github.com/gathanega/study-timer-ypt.git
cd study-timer-ypt
python3 -m http.server 4173
```

Buka `http://localhost:4173`.

Pada Windows:

```powershell
python -m http.server 4173
```

## Teknologi

- HTML5
- CSS3
- JavaScript vanilla
- Web Storage API
- Web Audio API
- Dialog API
- Google Fonts: Space Grotesk dan DM Mono

## Data dan privasi

Versi ini tidak membutuhkan backend dan tidak mengirim data belajar ke server. Progress disimpan di `localStorage` browser pada perangkat pengguna.

Tombol **reset data** di footer menghapus progress lokal dan mengembalikan data demo awal.

## Arah pengembangan

Versi berikutnya dapat menambahkan:

- akun dan sinkronisasi lintas perangkat;
- grup belajar dan leaderboard real-time;
- notifikasi pengingat;
- PWA dan offline support;
- riwayat sesi per tanggal;
- goal mingguan dan kalender heatmap;
- timer berbasis timestamp agar tetap presisi ketika tab ditangguhkan.

## Batasan versi MVP

Leaderboard masih menggunakan data demo. Penyimpanan masih lokal. Timer menggunakan interval browser untuk versi awal; aplikasi production sebaiknya memakai timestamp absolut dan Service Worker untuk menjaga akurasi ketika tab tidak aktif.

## Lisensi

Belum ditentukan.
