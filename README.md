# Ruang Deal — Portal Investor

Prototipe interaktif untuk membandingkan enam peluang properti fiktif, meninjau kesiapan transaksi, dan menguji tiga skenario arus kas. Seluruh nama aset, nilai, dokumen, dan ilustrasi merupakan contoh. Proyeksi ini tidak menjamin hasil investasi.

[Buka demo Ruang Deal](https://herlanmustopa.github.io/ruang-deal/)

## Struktur

Aplikasi dibuat dengan Next.js App Router, TypeScript, dan Tailwind CSS. Kodenya ada di [`apps/web/`](apps/web/README.md), sesuai rencana produk 2027. Di sana juga ada cara menjalankan, menguji, dan struktur foldernya.

```bash
cd apps/web
npm install
npm run dev
```

Demo vanilla JS sebelumnya sudah digantikan versi ini. Kodenya masih bisa dilihat di riwayat git, commit `04589d7`.

## GitHub Pages

Workflow [`web`](.github/workflows/web.yml) menjalankan lint, typecheck, uji unit, build, dan Playwright di setiap push dan pull request. Push ke `master` lalu di-build sebagai static export dan di-deploy ke GitHub Pages. Sumber GitHub Pages harus diatur ke **GitHub Actions** (Settings → Pages → Build and deployment).

Aset tersimpan, pasangan pembanding, dan preferensi tampilan disimpan di peramban pengunjung. Jangan masukkan data transaksi nyata ke repo ini.

## Pemeriksaan singkat

Langkah-langkah berikut juga diuji otomatis di `apps/web/tests/e2e`.

1. Cari Bandung dan pilih status Conditional. Daftar menampilkan dua aset.
2. Buka Dago Hills Retreat, lalu pilih Arus kas. IRR dasar 16,8% berubah menjadi 10,0% saat skenario konservatif dipilih.
3. Pilih Bandingkan aset dan tambahkan Cikarang Logistics Park. Skenario konservatif tetap aktif.
4. Ubah tema, simpan satu aset, kemudian buka kembali halaman untuk memeriksa preferensi lokal.

## Atribusi

Font Inter dan Fraunces menggunakan SIL Open Font License. Ikon berasal dari Lucide. Teks lisensi ada di [`apps/web/public/licenses/`](apps/web/public/licenses/).
