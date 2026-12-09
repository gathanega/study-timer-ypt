# Nadi — Study with intention

Aplikasi penghitung waktu belajar yang terinspirasi pola produk YPT: timer fokus, mata pelajaran, target harian, streak, statistik mingguan, dan lingkaran belajar.

## Menjalankan

Aplikasi ini tidak membutuhkan build tool atau dependency.

```bash
python -m http.server 4173
```

Buka `http://localhost:4173`.

## Fitur MVP

- Timer fokus 25 menit.
- Mode istirahat 5 menit dan istirahat panjang 15 menit.
- Mulai, jeda, reset, dan shortcut `Space`.
- Pemilihan mata pelajaran.
- Target belajar harian yang bisa diubah.
- Statistik waktu belajar 7 hari.
- Papan subjek mingguan.
- Streak belajar dan leaderboard demo lokal.
- Tambah subjek.
- Suara selesai sesi yang dapat dimatikan.
- Data tersimpan di `localStorage` browser.
- Responsive untuk desktop dan mobile.
- Dukungan `prefers-reduced-motion`.

## Arah produk

Nadi tidak menyalin identitas visual YPT. Ia mengambil pola kegunaan yang relevan: waktu belajar harus terlihat, progres harus terasa, dan komunitas harus memberi dorongan tanpa mengganggu fokus. Versi berikutnya dapat menambahkan akun, sinkronisasi lintas perangkat, grup belajar nyata, notifikasi, dan sinkronisasi server.

## File

- `index.html` — struktur dan konten aplikasi.
- `styles.css` — visual system, layout, responsive, motion.
- `app.js` — timer, state, persistence, statistik, dan interaksi.
- `robots.txt` — aturan crawler dasar.

## Batasan MVP

Data masih lokal dan leaderboard masih data demo. Timer memakai JavaScript interval untuk MVP; bila aplikasi dipakai sebagai PWA production, timer sebaiknya direkonsiliasi dengan timestamp absolut dan Service Worker agar tetap akurat saat tab ditangguhkan.
