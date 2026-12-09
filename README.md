# FRAME//RAW — PINKPRINT EDITION

Website personal eksperimental (Next.js App Router, TypeScript, Tailwind, Three.js, GSAP, Lenis, Framer Motion).

## Menjalankan di HP (Termux)

1. Pasang Termux dari F-Droid, lalu jalankan:
   ```
   pkg update && pkg upgrade
   pkg install nodejs git unzip
   ```
2. Ekstrak zip, masuk ke folder proyek:
   ```
   unzip frame-raw-nextjs.zip
   cd frame-raw
   ```
3. Pasang dependensi (sekali saja, butuh koneksi internet dan ruang penyimpanan lumayan):
   ```
   npm install
   ```
4. Jalankan server pengembangan:
   ```
   npm run dev
   ```
5. Buka browser di HP, lalu akses `http://localhost:3000`.

Untuk cek tipe TypeScript: `npm run typecheck`. Untuk build produksi: `npm run build && npm start`.

## Yang perlu diganti

- `data/content.ts`: judul proyek, kategori, tahun, arsip, dan skill (saat ini placeholder).
- `components/contact/Contact.tsx`: email, Instagram, dan nomor WhatsApp.
- `components/about/About.tsx`: teks bio, lokasi, dan status.
- `public/profile.png`: foto profil.

## Catatan

- Semua bagian ada di satu halaman (`/`). Rute terpisah seperti `/about` atau `/lab` belum dibuat.
- Scene 3D dimuat hanya di sisi klien dan memakai versi lebih ringan di perangkat mobile.
- Preloader dan animasi menghormati `prefers-reduced-motion`.
