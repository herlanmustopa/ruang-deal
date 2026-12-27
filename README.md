# Ruang Deal — Portal Investor

Prototipe interaktif untuk membandingkan enam peluang properti fiktif, meninjau kesiapan transaksi, dan menguji tiga skenario arus kas. Seluruh nama aset, nilai, dokumen, dan ilustrasi merupakan contoh. Proyeksi ini tidak menjamin hasil investasi.

[Buka demo Ruang Deal](https://herlanmustopa.github.io/ruang-deal/)

## Pratinjau lokal

Dari direktori ini, jalankan `python3 -m http.server 8080 --bind 127.0.0.1`, lalu buka [localhost:8080](http://localhost:8080/). Seluruh aset dimuat secara lokal. Aplikasi tidak membutuhkan instalasi paket, layanan backend, atau kunci API.

## GitHub Pages

GitHub Pages mengambil berkas dari cabang `master`, folder **/ (root)**. Untuk memperbarui demo, kirim perubahan ke cabang tersebut. Tautan aset bersifat relatif sehingga situs dapat dibuka dari subdirektori repo.

## Struktur

- `index.html` memuat halaman utama.
- `style.css` mengatur tema, tipografi dan tata letak responsif.
- `data.js` memuat contoh aset, asumsi dan perhitungan IRR tahunan.
- `app.js` menangani daftar peluang, pencarian, filter, kajian dan perbandingan dua aset.
- `icons.js` dan `assets/` memuat ikon, foto ilustrasi, logo, font, dan lisensi terkait.

Preferensi tampilan, aset tersimpan, dan pasangan pembanding tersimpan di peramban pengunjung. Hindari memasukkan data transaksi nyata ke dalam berkas publik ini.

## Pemeriksaan singkat

1. Cari Bandung dan pilih status Conditional. Daftar menampilkan dua aset.
2. Buka Dago Hills Retreat, lalu pilih Arus kas. IRR dasar 16,8% berubah menjadi 10,0% saat skenario konservatif dipilih.
3. Pilih Bandingkan aset dan tambahkan Cikarang Logistics Park. Skenario konservatif tetap aktif.
4. Ubah tema, simpan satu aset, kemudian buka kembali halaman untuk memeriksa preferensi lokal.

## Versi Next.js

Revamp ke Next.js App Router + TypeScript + Tailwind ada di [`apps/web/`](apps/web/README.md), sesuai rencana produk 2027. Demo di root tetap tayang di GitHub Pages sampai versi Next.js siap. Workflow `web` menjalankan lint, typecheck, uji unit, build, dan Playwright. Workflow yang sama juga bisa men-deploy demo di `/` dan versi Next.js di `/v2/` setelah sumber GitHub Pages diubah ke **GitHub Actions**.

## Atribusi

Font Inter dan Fraunces menggunakan SIL Open Font License. Ikon berasal dari Lucide. Teks lisensi tersedia dalam direktori `assets/`.
