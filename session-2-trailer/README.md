# Session 2 trailer: Roadmap Menjadi FDE

Trailer vertikal 1080×1920, 30 fps, 45 detik.
Dari trailer Session 1 cuma diambil bahasa visualnya: animasi berbasis garis dan motion, plus tone warna navy, abu terang, dan teal→hijau.
Struktur scene dan grafiknya mengikuti deck "Roadmap Menjadi FDE Integration" (20 Okt 2026). Tiap scene adalah satu halaman deck, dengan konsep grafik yang sama digambar ulang sebagai line-art yang bergerak.
Teksnya verbatim dari deck. Transisi pakai sweep garis, header/footer ala deck (PAGE xx / 12).

| Detik | Halaman deck | Grafik |
|---|---|---|
| 0–5,5 | 01 Cover | Gunung, jalan berliku, bendera di puncak, ikon melayang, FDE + ITA berjalan naik |
| 5,5–10,5 | 02 Kenapa FDE | Kartu SE/QA/PM mengalir menyatu jadi FDE (+ ITA), angka 3→1, 14→9, 2, 0 |
| 10,5–15 | 03 Siklus project | Jalan bergelombang, 3 stasiun Pre-sales/Delivery/Support |
| 15–19,5 | 04 Pola kerja FDE + ITA | Layar kode + chat, alur arahkan → verifikasi → putuskan |
| 19,5–23,5 | 05 Standar skill | Grid 9 skill lengkap dengan pola AI dan ukuran output |
| 23,5–27,5 | 06 Layak FDE | Tangga L0–L3, FDE naik sampai L2, ITA + medali di L3 |
| 27,5–31,5 | 07 Uji kelayakan | 5 uji, sorotan uji deteksi kesalahan AI (4 dari 5 tertangkap) |
| 31,5–36 | 08 Roadmap 7 minggu | Pegunungan dengan bendera Fase 0–4 |
| 36–40 | Speaker | Ashari Juang, Head of Engineering |
| 40–45 | Penutup | Kembali ke puncak, "Roadmap Menjadi FDE Integration" |

## Render

```bash
node render.mjs                                    # out/session2-trailer-30s.mp4 (tanpa audio)
node render.mjs --bgm bgm.m4a --bgm-start 0        # + out/session2-trailer-30s-music.mp4
node render.mjs --session "SESSION 2 · THU 29 OCT" # ganti label di end card
node render.mjs --stills                           # cuma PNG di momen-momen kunci
node render.mjs --mux-only --bgm assets/bgm-mountain-trials.mp3 --bgm-gain -2   # tambah musik tanpa render ulang
```

BGM: Joshua McLean, "Mountain Trials" (no copyright, 8-bit), mulai dari detik 0, -2 dB, fade-in 0,6 detik, fade-out 2 detik.

Butuh Node + Playwright (Chromium) dan ffmpeg. Buka `index.html` di browser untuk preview yang looping.
