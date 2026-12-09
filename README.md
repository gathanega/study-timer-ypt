<p align="center">
  <img src="assets/nadi-mark.svg" alt="Logo Nadi" width="96">
</p>

<h1 align="center">Nadi</h1>

<p align="center"><strong>Study with intention.</strong></p>

<p align="center">
  <a href="https://nadialatbelajar.vercel.app">Demo live</a> ·
  <a href="https://github.com/gathanega/study-timer-ypt">Repository</a> ·
  <a href="#menjalankan-lokal">Menjalankan lokal</a> ·
  <a href="#teknologi">Teknologi</a>
</p>

<p align="center"><em>Timer belajar sederhana untuk membangun ritme, bukan sekadar mengejar durasi.</em></p>

<p align="center">
  <img src="https://img.shields.io/badge/status-MVP-d8f36b?style=flat-square&labelColor=10140f&color=819a45" alt="Status MVP">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=111111" alt="JavaScript Vanilla">
  <img src="https://img.shields.io/badge/deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Deploy Vercel">
  <a href="https://nadialatbelajar.vercel.app"><img src="https://img.shields.io/badge/demo-nadialatbelajar.vercel.app-d8f36b?style=flat-square&labelColor=10140f" alt="Demo Nadi"></a>
</p>

Nadi adalah aplikasi penghitung waktu belajar berbasis web untuk pelajar dan mahasiswa. Aplikasi ini mengambil pola kegunaan dari YPT—timer fokus, target harian, mata pelajaran, streak, statistik, dan lingkaran belajar—lalu menyusunnya dalam antarmuka dark editorial yang tenang dan fokus.

## Daftar isi

- [Preview](#preview)
- [Fitur](#fitur)
- [Menjalankan lokal](#menjalankan-lokal)
- [Teknologi](#teknologi)
- [Struktur folder](#struktur-folder)
- [Data dan privasi](#data-dan-privasi)
- [Arah pengembangan](#arah-pengembangan)
- [Batasan MVP](#batasan-mvp)
- [Lisensi](#lisensi)

## Preview

Demo tersedia di [nadialatbelajar.vercel.app](https://nadialatbelajar.vercel.app).

<img src="docs/screenshots/dashboard.jpeg" alt="Dashboard Nadi dengan timer fokus, target harian, statistik belajar, dan leaderboard" width="900">

## Fitur

### Timer fokus

Timer utama menggunakan sesi fokus 25 menit, istirahat pendek 5 menit, dan istirahat panjang 15 menit. Pengguna dapat memulai, menjeda, atau mereset sesi. Tombol `Space` dapat digunakan sebagai shortcut mulai dan jeda.

### Target harian

Pengguna dapat menetapkan target belajar dalam jam. Progress, sisa waktu, dan pesan motivasi berubah mengikuti durasi yang tercatat hari itu.

### Papan ritme subjek

Waktu belajar dikelompokkan berdasarkan mata pelajaran. Pengguna dapat memilih subjek aktif dan menambahkan subjek baru tanpa database.

### Statistik konsistensi

Grafik tujuh hari menampilkan pola belajar secara ringkas. Tujuannya bukan membuat pengguna mengejar angka, tetapi membantu melihat ritme yang mulai terbentuk.

### Streak dan lingkaran belajar

Streak memberi dorongan untuk kembali belajar setiap hari. Leaderboard lokal menggunakan data demo untuk menunjukkan arah fitur sosial yang dapat dikembangkan berikutnya.

### Local-first

Progress disimpan di browser melalui `localStorage`. Tidak ada akun, backend, atau data belajar yang dikirim ke server pada versi MVP ini.

### Responsive dan accessible

Layout menyesuaikan desktop dan mobile. Tombol memiliki focus state, modal target memiliki label, status timer menggunakan live region, dan animasi menghormati `prefers-reduced-motion`.

## Menjalankan lokal

Repository ini tidak membutuhkan Node.js, framework, atau dependency tambahan. Versi production tersedia di [nadialatbelajar.vercel.app](https://nadialatbelajar.vercel.app).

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

| Teknologi | Kegunaan |
| --- | --- |
| HTML5 | Struktur halaman dan semantic markup |
| CSS3 | Design system, layout, responsive, dan animasi |
| JavaScript Vanilla | Timer, interaksi, state, dan persistence |
| Web Storage API | Penyimpanan progress lokal |
| Web Audio API | Feedback suara saat sesi selesai |
| Dialog API | Modal pengaturan target |
| Space Grotesk | Tipografi antarmuka |
| DM Mono | Label, metadata, dan statistik |

## Struktur folder

```text
.
├── assets/
│   └── nadi-mark.svg       # Logo aplikasi
├── docs/
│   └── screenshots/
│       └── dashboard.jpeg  # Preview dashboard
├── app.js                  # Timer, state, localStorage, dan interaksi
├── index.html              # Halaman aplikasi
├── robots.txt              # Aturan crawler dasar
├── styles.css              # Tema visual dan responsive layout
└── README.md
```

## Data dan privasi

Versi ini tidak membutuhkan backend dan tidak mengirim data belajar ke server. Progress disimpan di `localStorage` browser pada perangkat pengguna.

Tombol **reset data** di bagian footer menghapus progress lokal dan mengembalikan data demo awal.

## Arah pengembangan

- Akun dan sinkronisasi lintas perangkat.
- Grup belajar dan leaderboard real-time.
- Notifikasi pengingat belajar.
- PWA dan offline support.
- Riwayat sesi per tanggal.
- Goal mingguan dan kalender heatmap.
- Timer berbasis timestamp agar tetap presisi ketika tab ditangguhkan.

## Batasan MVP

Leaderboard masih menggunakan data demo. Penyimpanan masih lokal. Timer menggunakan interval browser untuk versi awal; aplikasi production sebaiknya memakai timestamp absolut dan Service Worker untuk menjaga akurasi ketika tab tidak aktif.

## Lisensi

Belum ditentukan.

## Demo

- Production: [nadialatbelajar.vercel.app](https://nadialatbelajar.vercel.app)
- Repository: [github.com/gathanega/study-timer-ypt](https://github.com/gathanega/study-timer-ypt)
