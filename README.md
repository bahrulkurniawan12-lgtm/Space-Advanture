# Space Adventure: Petualangan Menjelajahi Bumi

Media belajar interaktif IPA kelas VI SD tentang **rotasi dan revolusi Bumi**: 6 modul, simulasi 3D, kuis bergaya game, lencana, dan mode offline.
Tanpa iklan, tanpa akun, tanpa data pribadi, tanpa tautan keluar. Progres hanya disimpan di perangkat (localStorage).

## Menjalankan secara lokal

Butuh server statis agar Service Worker dan tekstur foto opsional dapat bekerja. Pilih salah satu:

```bash
# Python
python3 -m http.server 8080
# atau Node
npx serve .
```

Buka `http://localhost:8080`. Untuk publikasi, unggah seluruh isi folder ini ke hosting statis (GitHub Pages, Netlify, server sekolah). Wajib lewat HTTPS agar mode offline aktif.
Membuka `index.html` langsung dari berkas (file://) tetap berjalan, hanya tanpa Service Worker dan tanpa tekstur foto opsional.

## Susunan berkas

| Berkas | Fungsi |
| --- | --- |
| `index.html` | Seluruh aplikasi: CSS, data JSON materi dan soal, serta JavaScript |
| `sw.js` | Service Worker (cache untuk offline) |
| `manifest.webmanifest`, `icon.svg` | Pemasangan sebagai aplikasi (PWA) |
| `assets/textures/textures.json` | Daftar tekstur foto opsional |
| `assets/ASET.md` | Daftar aset, sumber, dan lisensi |

Di dalam `index.html` kode dibagi menjadi bagian terpisah dan diberi komentar: inti (state, router, ikon, maskot), audio, pembuat tekstur dan renderer bola, adegan 3D, layar, pemutar modul, interaksi modul, kuis dan pengaturan.
Materi dan soal ada di blok `<script type="application/json" id="data-...">` (modul-1 sampai modul-6, soal-1 sampai soal-6, soal-akhir, config, badges, timezones, goals, bgm-list). Mengubah isi materi cukup dengan mengedit blok JSON tersebut.

## Catatan teknis

- **Tanpa Three.js dan tanpa CDN.** Bumi, Bulan, Matahari, dan planet dirender oleh renderer bola buatan sendiri di Canvas 2D (per piksel), dengan lapisan: warna siang, relief, lautan mengilap (specular), lampu kota malam, awan terpisah yang berputar lebih cepat, atmosfer biru Fresnel, dan terminator lembut. Karena tidak butuh WebGL, aplikasi otomatis berjalan di semua perangkat.
- **Kualitas adaptif.** Desktop memakai tekstur 1024 px dan Chromebook/tablet/HP memakai 512 px. Bila FPS di bawah 30 selama 3 detik, resolusi render turun otomatis.
- **Audio** disintesis lewat Web Audio API (tanpa berkas): GainNode master, BGM, dan SFX terpisah. Tiga trek BGM, empat SFX.
- **Tekstur foto (opsional).** Taruh berkas di `assets/textures/4k/` (desktop) dan `assets/textures/2k/` (perangkat ringan), lalu isi `assets/textures/textures.json`, misalnya:
  ```json
  { "files": { "earth": "img-earth-day.jpg", "night": "img-earth-night.jpg", "clouds": "img-earth-clouds.jpg", "moon": "img-moon.jpg", "sun": "img-sun.jpg", "mars": "img-mars.jpg" } }
  ```
  Peta harus berformat equirectangular (rasio 2:1). Kunci yang dikenali: `earth`, `night`, `clouds`, `moon`, `sun`, `mercury`, `venus`, `mars`, `jupiter`, `saturn`, `uranus`, `neptune`.
- **Aksesibilitas:** tombol minimal 56 px, kontras tinggi, teks besar, kurangi gerak, narator suara (Web Speech), dan navigasi keyboard. Mode portrait menampilkan arahan memutar perangkat.

## Daftar periksa sebelum dipakai di kelas

1. Uji di laptop, tablet, dan Chromebook sekolah (Chrome terbaru).
2. Buka sekali dengan internet agar Service Worker menyimpan aplikasi, lalu uji dengan mode pesawat.
3. Selesaikan keenam modul dan kuis akhir untuk memastikan lencana dan layar penutup muncul.
