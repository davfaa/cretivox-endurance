# Cretivox Endurance Portfolio

Portfolio front-end berbasis Next.js, Tailwind CSS, dan GSAP. Halaman utama memakai login gate sederhana dengan API DummyJSON, lalu menampilkan konten page saya Muhammad Dava Kayla Kalam Perdana.

## Menjalankan Project

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

Credential demo:

```text
username: emilys
password: emilyspass
```

## Script Penting

```bash
npm run lint
npm run build
npm run start
```

`npm run build` wajib berhasil sebelum deploy min.

## File Dan Folder Yang Masuk GitHub

Ini yang dimasukin ke GitHub:

- `app/`
- `public/`
- `package.json`
- `package-lock.json`
- `next.config.ts`
- `tsconfig.json`
- `eslint.config.mjs`
- `postcss.config.mjs`
- `next-env.d.ts`
- `README.md`

## Deploy Ke Vercel

1. Push project ke GitHub.
2. Buka `https://vercel.com/new`.
3. Pilih repository GitHub project ini.
4. Framework akan terdeteksi sebagai `Next.js`.
5. Gunakan setting default:
   - Install Command: `npm install`
   - Build Command: `npm run build`
   - Output Directory: kosongkan/default
6. Klik `Deploy`.
7. Setelah selesai, buka URL Vercel yang diberikan.

Tidak ada environment variable yang wajib untuk project saat ini.

Kalo

## Deploy Ke Netlify

1. Push project ke GitHub.
2. Buka `https://app.netlify.com/start`.
3. Import repository GitHub project ini.
4. Gunakan setting:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Deploy.

Netlify biasanya memasang runtime/plugin Next.js otomatis. Kalau muncul warning plugin, ikuti rekomendasi Netlify untuk Next.js yak.

## Catatan Audit

- Route yang tersedia: `/`.
- Asset portfolio ada di `public/assets/`.
- Login memakai API eksternal `https://dummyjson.com/user/login`, jadi halaman login membutuhkan koneksi internet saat pengguna menekan tombol login.
- Build production sudah sukses di lokal.
