// Studi kasus sintetis. Semua angka menggunakan satuan Rp miliar.
const deals = [
 {id:'cikarang',name:'Cikarang Logistics Park',city:'Bekasi, Jawa Barat',type:'Logistik',capital:32,
 cash:[2.6,2.9,3.2,3.4,3.6,3.9,4.1],sale:50,ready:true,area:'9.600 m²',building:'6.200 m²',setup:4.8,
 concept:'Bagi gudang menjadi tiga unit sewa untuk distributor dan operator logistik. Kontrak bertahap mengurangi ketergantungan pada satu tanggal perpanjangan.',
 risk:'Satu calon penyewa membutuhkan 55% luas gudang. Jika batal, lebih dari separuh ruang berisiko kosong.',
 check:'Minta surat minat dan jadwal pindah dari dua penyewa cadangan sebelum renovasi.',
 assumption:'Gudang terisi 75% pada tahun pertama dan 90% mulai tahun ketiga. Sewa naik 4% per tahun.',
 operator:'Pengelola gudang regional sedang menilai biaya keamanan dan bongkar muat. Kontrak belum ditandatangani.',
 exit:'Jual aset beserta kontrak sewa pada akhir tahun ketujuh. Jika kontrak utama belum diperpanjang, jangka waktu penjualan bisa bertambah.',
 doc:'Kapasitas lantai dan akses truk perlu diuji sebelum penyewa masuk.',source:'Rencana sewa gudang, unit A–C'},
 {id:'setiabudi',name:'Setiabudi Residence',city:'Bandung, Jawa Barat',type:'Hunian',capital:18.5,
 cash:[0.2,1.2,2.6,3.4],sale:26.71,ready:false,area:'3.200 m²',building:'1.860 m²',setup:6,
 concept:'Renovasi delapan rumah menjadi hunian sewa berperabot. Tawarkan kontrak satu tahun kepada keluarga dan tenaga profesional.',
 risk:'Persetujuan akses bersama belum tertulis. Penyerahan unit bisa mundur jika pemilik jalan mengubah syarat.',
 check:'Konfirmasikan hak akses dengan pemilik jalan dan tinjau perjanjian bersama penasihat hukum.',
 assumption:'Empat rumah disewakan pada akhir tahun pertama. Seluruh rumah siap digunakan pada tahun ketiga.',
 operator:'Manajemen hunian ditawarkan kepada dua pengelola lokal. Penawaran biaya masih ditinjau.',
 exit:'Tawarkan delapan rumah sebagai satu portofolio sewa pada tahun keempat. Penjualan per unit memerlukan kajian terpisah.',
 doc:'Perjanjian tertulis untuk akses jalan bersama belum tersedia.',source:'Rencana renovasi delapan unit'},
 {id:'sima',name:'TB Simatupang Office',city:'Jakarta Selatan, DKI Jakarta',type:'Perkantoran',capital:45,
 cash:[3.7,4,4.3,4.5,4.7,4.9],sale:65.05,ready:true,area:'2.450 m²',building:'5.800 m²',setup:7.5,
 concept:'Bagi dua lantai kantor menjadi ruang siap pakai. Pertahankan penyewa lama di lantai lain agar pendapatan sewa tetap berjalan saat renovasi.',
 risk:'Dua kontrak sewa berakhir pada tahun ketiga. Keduanya menyumbang 35% pendapatan sewa.',
 check:'Mulai negosiasi 12 bulan sebelum kontrak berakhir dan anggarkan masa kosong antarpenyewa.',
 assumption:'Tingkat hunian awal 78% meningkat menjadi 88% pada tahun keempat. Sewa naik 3% per tahun.',
 operator:'Pengelola gedung eksisting bersedia melanjutkan operasi dengan peninjauan ulang atas biaya layanan.',
 exit:'Jual gedung kepada pemilik jangka panjang pada tahun keenam setelah kontrak sewa utama diperpanjang.',
 doc:'Perlu pembaruan informasi mengenai opsi perpanjangan dari dua penyewa utama.',source:'Jadwal sewa dan biaya gedung'},
 {id:'dago',name:'Dago Hills Retreat',city:'Bandung, Jawa Barat',type:'Hospitalitas',capital:24.5,
 cash:[1.4,1.9,2.3,2.6,2.9],sale:38.55,ready:true,area:'4.800 m²',building:'2.160 m²',setup:7,
 concept:'Renovasi vila menjadi resor 28 kamar. Pendapatan berasal dari sewa kamar, restoran, dan acara privat.',
 risk:'Okupansi hari kerja bisa meleset dari asumsi 62%.',
 check:'Uji permintaan dari perusahaan untuk acara tengah pekan. Cocokkan data pemesanan bulanan dengan penerimaan kas selama 12 bulan.',
 assumption:'Okupansi stabil pada 62% di hari kerja dan 80% di akhir pekan mulai tahun ketiga. Tarif rata-rata Rp1,25 juta per malam.',
 operator:'Dua calon pengelola hotel butik sedang ditinjau. Biaya pengelolaan dalam simulasi sebesar 3% dari pendapatan kotor.',
 exit:'Jual resor beserta operasionalnya pada akhir tahun kelima. Jika belum ada pembeli, lanjutkan pengelolaan dan tinjau ulang harga jual.',
 doc:'Kepastian biaya renovasi dan kesepakatan dengan operator masih perlu dikonfirmasi.',source:'Model operasi resor 28 kamar'},
 {id:'braga',name:'Braga Courtyard',city:'Bandung, Jawa Barat',type:'Ritel',capital:12.8,
 cash:[1.1,1.2,1.3,1.4,1.5],sale:15.77,ready:false,area:'1.180 m²',building:'1.520 m²',setup:2.1,
 concept:'Ubah empat ruko menjadi ruang kuliner dan toko dengan halaman bersama. Gunakan sewa minimum dan bagi hasil berdasarkan omzet.',
 risk:'Batas penggunaan halaman belum disepakati. Kapasitas tempat duduk akan berkurang jika area luar tidak tersedia.',
 check:'Minta persetujuan tertulis dan uji kelayakan sewa dengan seluruh kursi berada di dalam ruangan.',
 assumption:'Tiga dari empat unit terisi pada tahun pertama. Unit keempat mulai disewa pada tahun kedua.',
 operator:'Pengelola area komersial sedang menyusun tarif layanan dan rencana pengelolaan halaman bersama.',
 exit:'Jual seluruh blok ruko pada akhir tahun kelima. Tinjau harga penawaran setelah dua tahun data omzet tersedia.',
 doc:'Persetujuan penggunaan halaman bersama masih ditunggu.',source:'Proyeksi sewa empat ruko'},
 {id:'bogor',name:'Bogor Garden Suites',city:'Bogor, Jawa Barat',type:'Hunian',capital:27,
 cash:[1.2,1.6,2.3,2.6,2.9,3.2],sale:46.11,ready:true,area:'3.650 m²',building:'4.920 m²',setup:5,
 concept:'Siapkan 64 apartemen berperabot untuk sewa bulanan. Sediakan layanan kebersihan dan pemeliharaan terpusat.',
 risk:'Perputaran penyewa bulanan bisa membuat biaya perawatan dan masa kosong melebihi anggaran.',
 check:'Uji biaya penggantian perabot dan minta data lama tinggal dari pengelola apartemen pembanding.',
 assumption:'Okupansi awal 65% naik menjadi 85% pada tahun ketiga. Setiap tahun tersedia cadangan penggantian perabot.',
 operator:'Calon pengelola sewa bulanan menawarkan kontrak tiga tahun. Standar layanan masih dibahas.',
 exit:'Jual gedung sebagai apartemen sewa beroperasi pada akhir tahun keenam. Perpanjangan masa pegang membutuhkan tambahan cadangan.',
 doc:'Kebijakan penggantian perabot dalam kontrak operator masih terbuka.',source:'Model sewa 64 unit'}
];
const scenarios=[
 {label:'Konservatif',op:.8,exit:.75,note:'Arus kas operasi turun 20% dan hasil penjualan turun 25% dari skenario dasar.'},
 {label:'Dasar',op:1,exit:1,note:'Menggunakan asumsi operasi dan penjualan dalam kajian awal.'},
 {label:'Optimistis',op:1.1,exit:1.1,note:'Arus kas operasi dan hasil penjualan naik 10% dari skenario dasar.'}
];
const asset = id => deals.find(d=>d.id===id);
const nf = (n,min=0,max=2) => n.toLocaleString('id-ID',{maximumFractionDigits:max,minimumFractionDigits:min});
const money = n=>'Rp'+nf(n)+' miliar';
const statusLabel=d=>d.ready?'Ready to Deal':'Conditional';
const yrs=d=>d.cash.length+' tahun';
function model(d,i=1) {
 const s=scenarios[i], op=d.cash.map(x=>x*s.op), sale=d.sale*s.exit;
 const flows=[-d.capital,...op]; flows[flows.length-1]+=sale;
 // One initial outflow and positive subsequent flows give a unique annual IRR.
 let lo=-0.99,hi=5;
 for(let k=0;k<65;k++){
  const mid=(lo+hi)/2;
  if(flows.reduce((sum,v,t)=>sum+v/Math.pow(1+mid,t),0)>0)lo=mid;else hi=mid;
 }
 const rate=100*(lo+hi)/2;
 return {op, sale,flows,rate,irr:nf(rate,1,1)+'%',multiple:nf((sale+op.reduce((sum,v)=>sum+v,0))/d.capital,2,2)+'×'};
}
