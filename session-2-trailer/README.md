# Session 2 trailer: Roadmap Menjadi FDE

Trailer vertikal 1080×1920, 30 fps, 31 detik. Style-nya ngikutin trailer Session 1: navy gelap dan abu terang, gradient teal→hijau, transisi circle-wipe, teks typewriter dan blur-in.
Semua teks diambil dari deck "Roadmap Menjadi FDE Integration" (20 Okt 2026).

| Detik | Scene | Teks (dari deck) |
|---|---|---|
| 0–5 | Chip role SE, QA, PM jadi 3 → 1 | "Tiga role lama menyatu jadi satu FDE." |
| 5–11 | Siklus project (pre-sales, delivery, support) | "Satu orang, dari pre-sales sampai support." / "FDE memegang project." |
| 11–16 | Loop Arahkan → ITA → Verifikasi → Putuskan | "ITA mengerjakan, FDE memutuskan." / "FDE tidak lagi mengerjakan semuanya." |
| 16–22 | Grid 9 skill, level L0→L2 (AI-first L3) | "Sembilan skill." / "Layak FDE = L2 di semua skill, plus L3 di AI-first dan dua skill lain." |
| 22–26 | Speaker: Ashari Juang, Head of Engineering | "Jalan menjadi FDE." |
| 26–31 | End card | "AI Agent Sharing Session" · "Tomorrow." |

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
