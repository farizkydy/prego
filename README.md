# PREGO — Go Pregnant

Pendamping kehamilan berbasis minggu gestasi untuk ibu hamil pertama kali di Indonesia.
Mobile-first React web app, offline-capable (PWA), 100% lokal — tanpa backend, tanpa analitik.

## Stack

- Vite + React + TypeScript
- Tailwind CSS (palet brand PREGO)
- Vitest + React Testing Library + axe-core
- Playwright (mobile e2e)
- vite-plugin-pwa (Workbox)

## Perintah

```bash
npm install
npm run dev        # dev server
npm run build      # typecheck + build produksi
npm test           # unit + komponen + aksesibilitas (Vitest)
npm run e2e        # e2e mobile (Playwright, auto build+preview)
npm run typecheck  # tsc saja
```

## Arsitektur

- `src/lib/` — modul murni, teruji terisolasi:
  - `gestation.ts` — kalkulasi HPHT/HPL 280 hari, validasi, post-term
  - `storage.ts` — persistensi localStorage ber-skema (v1), reset, ekspor JSON
  - `checklist.ts` — toggle aksi mingguan, progres, riwayat
  - `appointments.ts` — CRUD jadwal, urutan, pengingat terdekat
  - `notifications.ts` — izin & notifikasi browser
  - `router.ts` — hash routing (Beranda/Checklist/Bahaya/Profil/Contoh)
- `src/content/` — konten terkurasi: 40 minggu lengkap, tanda bahaya 3 tingkat, sumber + metadata reviu klinis
- `src/state/AppContext.tsx` — state global, satu-satunya penulis localStorage
- `src/views/` — Onboarding (3 langkah), Dashboard, Checklist, Tanda Bahaya, Profil

## Prinsip produk

- Bahasa Indonesia, nada tenang, non-menghakimi
- Disclaimer medis wajib sebelum konten personalisasi
- 3–5 aksi per minggu; tanpa streak/penalti
- Data hanya di perangkat: lihat, ekspor, reset, hapus semua
- WCAG 2.2 AA: kontras, keyboard, screen reader, reduced-motion
- Konten menunggu reviu & persetujuan bidan/dokter berlisensi sebelum publikasi resmi (lihat `src/content/sources.ts`)

## Deployment

Static build → Vercel (atau host statis apa pun). Tidak ada environment variable.
