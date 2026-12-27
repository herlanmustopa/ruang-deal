# Ruang Deal — Web (Next.js)

Portal investor Ruang Deal. Versi ini menggantikan demo vanilla JS (commit `04589d7`); fitur, tampilan, dan angkanya setara dengan demo itu: daftar peluang, pencarian, filter, urutan, aset tersimpan, kajian empat tab, tiga skenario arus kas, dan perbandingan dua aset. Semua data masih fiktif.

Stack sesuai "02 · React vs Next.js dan arsitektur Go": Next.js App Router, TypeScript, dan Tailwind CSS v4. Untuk sekarang aplikasi di-build sebagai **static export** (`output: 'export'`) dan belum membutuhkan server. Setelah API Go tersedia, aplikasi akan pindah ke proses Node di belakang Nginx.

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:3000 → /investor/
npm run build      # static export ke out/
npm run preview    # sajikan out/ di http://127.0.0.1:4173
```

Butuh Node 20.9 atau lebih baru (CI memakai Node 24).

## Pemeriksaan

```bash
npm run lint
npm run typecheck   # next typegen + tsc
npm test            # Vitest: 18 kasus regresi IRR + logika katalog
npm run test:e2e    # Playwright terhadap out/ (desktop 1440 px dan ponsel 390 px)
npm run check       # semua perintah di atas, berurutan
```

Sekali saja sebelum e2e pertama: `npx playwright install chromium --only-shell`.

Uji regresi `tests/unit/finance.test.ts` mengunci hasil demo asli (commit `04589d7`) untuk 6 aset × 3 skenario. Contohnya, Dago Hills Retreat menghasilkan IRR 16,8% pada skenario dasar dan 10,0% pada skenario konservatif. Uji ini memastikan kesetaraan UI, bukan validasi finansial.

## Rute

| Rute | Isi |
| --- | --- |
| `/` | Meneruskan ke `/investor/`. Halaman publik menyusul bersama CMS. |
| `/investor/` | Peluang: karusel pilihan analis dan daftar aset |
| `/investor/tersimpan/` | Aset tersimpan |
| `/investor/bandingkan/` | Perbandingan dua aset dengan skenario yang sama |
| `/aset/[slug]/` | Kajian aset. Enam halaman di-prerender, masing-masing dengan judul dan deskripsi sendiri. Slug lain menghasilkan 404. |

## Struktur

```txt
src/app/              rute App Router, layout, globals.css (token desain)
src/components/       komponen UI (client components untuk interaksi)
src/lib/api.ts        satu-satunya akses data; nanti diganti klien OpenAPI ke Go
src/lib/finance.ts    skenario, arus kas dan IRR (demo; versi produksi di Go)
src/lib/catalog.ts    pencarian, filter dan urutan
src/lib/portal-store.ts  state lintas rute (useSyncExternalStore)
src/fixtures/deals.ts enam aset sintetis
tests/unit, tests/e2e Vitest dan Playwright
scripts/              server statis lokal dan perbaikan export di Windows
```

## Catatan

- **State.** Tema dan ukuran teks memakai key `rd-theme`/`rd-size` yang sama dengan demo, jadi preferensi lama tetap terbaca. Aset tersimpan (`rd-saved`) dan pasangan pembanding (`rd-pair`) juga tetap disimpan di peramban untuk demo. Di produksi keduanya dipindah ke API, dan `localStorage` hanya dipakai untuk preferensi visual.
- **Pencarian dan filter** bertahan saat membuka kajian lalu kembali. Posisi gulir juga dipulihkan. Pindah ke daftar lain mengosongkannya, sama seperti di demo.
- **Static export** tidak mendukung `cacheComponents` dan `partialPrefetching`, jadi keduanya dimatikan di `next.config.ts`.
- **Windows.** Next.js 16.5 menulis file prefetch per segmen ke folder bertingkat di Windows, sehingga prefetch mendapat 404 dan navigasi kadang macet. `scripts/fix-segment-files.mjs` berjalan setelah `next build` untuk meratakannya. Di Linux dan macOS skrip ini tidak melakukan apa pun.
- **basePath.** Atur `BASE_PATH=/ruang-deal` saat build untuk disajikan dari subdirektori. Workflow `.github/workflows/web.yml` melakukannya saat deploy ke GitHub Pages.

## Lisensi aset

Font Inter dan Fraunces memakai SIL Open Font License. Ikon dari Lucide (`lucide-react`). Teks lisensi ada di `public/licenses/`.
