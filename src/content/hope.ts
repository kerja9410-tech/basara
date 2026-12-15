// The legacy doors and heist choices remain physical prerequisites.
// Family evidence is permanent and only awarded in narrative order.
export const prologue = [
  {speaker:'Hari Terakhir · 05.12',text:'Sumur terakhir di lembah mengering. Aether Corporation menjual air dengan harga yang terus naik. Di laboratorium, Mika menemukan cara untuk memurnikannya dengan biaya murah.'},
  {speaker:'Mika',text:'Lily, mereka tahu aku menyalin penelitian itu. Tinggalkan rumah sekarang. Di tempat perlindungan ada kotak darurat kita.'},
  {speaker:'Mika',text:'Leo, dengarkan Ayah. Bawa ibumu ke tempat perlindungan. Jangan kembali mencariku. Apa yang Ayah buat bukan milik perusahaan. Suatu hari nanti, kamu akan mengerti.'},
  {speaker:'Kade · Keamanan Aether',text:'Mika sudah tewas. Salinannya tidak ada di lab. Temukan keluarganya.'},
  {speaker:'Lily',text:'Mesinnya mati. Kita jalan kaki. Leo, lihat lampu di balik bukit itu? Terus ke sana. Ibu akan menarik perhatian mereka.'},
  {speaker:'Leo',text:'Saat menoleh, kulihat mereka membawa Ibu. Aku berlari sampai tak sanggup berdiri. Saat bangun di kamp Last Chance, tenggorokanku terasa seperti pasir.'},
  {speaker:'Mara Voss',text:'Leo, minum dulu. Periksa pendingin di belakang pompa dan baca catatan di sana. Drone Tanner membawa persediaan kita ke The Garage. Kotak ayahmu ikut terangkut.'}
]
export interface Mission {
  title:string; site:string; goal:string; requires:string[]; evidence:string
  clue:string; options:string[]; correct:number; scene:string[]; dispatch:string
}
export const missions:Mission[]=[
  {title:'Kehilangan', site:'garage',goal:'Cari air dan buka brankas The Garage. Pulihkan radio keluarga dari kotak darurat.',requires:['garage.complete'],evidence:'radio',
   clue:'Kotak darurat • Sakelar penerima patah. Stiker Mika berbunyi “Dengarkan dulu. Jangan beri tahu mereka di mana kita berada.”',
   options:['Sambungkan kabel RX','Nyalakan pemancar TX','Kirim posisi otomatis'],correct:0,
   scene:['Leo|Ada perban di bawah tutupnya. Dan radio Ayah… lampunya masih menyala.','Mika · Rekaman|Kalau kita terpisah, cari pusat komunikasi Aether di Apex Vault. Setiap kendaraan keamanan melapor ke sana.','Leo|Nomor mobil yang membawa Ibu ada di buku ini. Mara bisa membantuku membacanya.'],
   dispatch:'Aku tandai Apex Vault di barat dataran garam. Cari nomor kendaraan itu di terminal pengiriman.'},
{title:'Sinyal Harapan', site:'apex',goal:'Lewati pengamanan Apex Vault dan pulihkan log kendaraan dari terminal brankas.',requires:['apex.complete'],evidence:'convoy',
 clue:'Log keamanan • Mobil 17 membawa tahanan dari gurun ke utara. Data kendaraan masuk tersimpan di kanal A, kendaraan keluar di B. Nomor terakhir adalah nomor mobil.',
 options:['A-17','B-17','B-71'],correct:1,
 scene:['Aether · 08.17|Transfer 17. Lily, 43 tahun. Status saat tiba: hidup. Tujuan disembunyikan atas perintah kepala keamanan.','Leo|Ibu masih hidup. Aku dengar suaranya di ujung rekaman. Di mana mereka menyembunyikannya?','Mara Voss|Koordinat di kepala berkas itu milik pusat pengawasan. Mereka menyimpan peta rute di sana.'],
 dispatch:'Susuri sisi utara dataran garam. Matikan kamera The Panopticon sebelum mencari arsip tahanan.'},
 {title:'Dalam Pengawasan',site:'panopticon',goal:'Hindari kamera dan buka arsip pengawasan untuk melacak kendaraan 17.',requires:['panopticon.complete','panopticon.archive'],evidence:'location',
 clue:'Arsip • Kendaraan 17 melewati kamera utara pukul 08.13. Perjalanan ke pintu tahanan empat menit. Pilih bingkai kedatangan.',
 options:['08.09','08.13','08.17'],correct:2,
 scene:['Leo|Itu syal Ibu, tersangkut di pintu belakang. Perbesar tulisan di gedungnya.','Mara Voss|Cloud Cathedral. Sayap tahanan. Pintu itu hanya menerima kredensial tingkat riset.','Leo|Di daftar peneliti ada nama Ayah. Aku akan cari perangkatnya di lab dulu.'],
 dispatch:'Laboratorium Mika di Alignment Spire, di sebelah timur. Ambil perangkatnya sebelum menuju pusat data.'},
{title:'Rahasia Ayah',site:'spire',goal:'Periksa meja kerja Mika di Alignment Spire dan tentukan nasib inti pemurni.',requires:['spire.complete','spire.core'],evidence:'device',
 clue:'Meja kerja • Di bawah foto keluarga ada dua kabel berlabel DATA dan DAYA. Mika menulis “Akun dicabut. Selamatkan isi memori tanpa menyalakan jaringan.”',
 options:['Pasang DAYA saja','Hubungkan kedua kabel','Format memori'],correct:0,
 scene:['Mika · Rekaman|Satu saringan ini bisa dibuat di bengkel kamp. Mereka menyuruhku menguncinya agar tiap liter tetap bisa ditagih. Aku menolak.','Leo|Itu sebabnya mereka membunuh Ayah. Ada salinan terenkripsi di Singularity Dome. Tapi akun di perangkat ini sudah mati.','Mika · Rekaman|Jika akses ditutup, pakai jalur pemeliharaan di pusat data. Ingat urutannya, Leo. Periksa, pulihkan, baru salin.'],
 dispatch:'Jangan buang perangkat itu. Pip akan memeriksa catatan inti pemurni di kamp. Cari terminal pemeliharaan Singularity Dome di selatan menara.'},
 {title:'Warisan Mika',site:'dome',goal:'Gunakan perangkat Mika di pusat data untuk memulihkan akses dan menyalin riset.',requires:['dome.complete','dome.end'],evidence:'archive',
 clue:'Terminal pemeliharaan • Prosedur pemulihan lokal. Pemeriksaan harus dilakukan sebelum akun aktif. Data hanya dapat dibaca dengan akun aktif.',
 options:['Pulihkan → Salin → Periksa','Periksa → Pulihkan → Salin','Periksa → Salin → Pulihkan'],correct:1,
 scene:['Aether · Pemeliharaan|Identitas peneliti pulih. Izin akses Cloud Cathedral aktif. Salinan lokal terverifikasi.','Leo|Ada diagram instalasi air di sini. Lampu dayanya merah. Tanpa listrik, semua rancangan ini belum bisa menghasilkan setetes pun.','Leo|Kusimpan salinannya. Aku jemput Ibu dulu.'],
 dispatch:'Kartu Mika sudah bisa membuka bagian logistik Cloud Cathedral. Ikuti jalur servis ke utara, lalu cari sayap tahanan.'},
{title:'Pertemuan Kembali',site:'cathedral',goal:'Buka sayap tahanan Cloud Cathedral dengan kredensial Mika. Evakuasi Lily ke kamp.',requires:['cathedral.complete','cathedral.end'],evidence:'evacuation',
 clue:'Pintu tahanan • Kartu riset dikenali. Kade memblokir lift utama. Jalur servis terhubung ke tempat penjemputan Mara.',
 options:['Panggil lift','Kunci semua pintu','Buka ruangan dan jalur servis'],correct:2,
 scene:['Lily|Leo? Kenapa kamu kembali? Ibu sudah bilang kamu harus pergi.','Leo|Aku nggak bisa kehilangan Ibu juga.','Lily|Ayahmu ingin kamu tetap hidup.','Leo|Kalau begitu, kita harus tetap hidup bersama.','Mara Voss|Aku sudah di pintu servis. Biar kuantar Lily ke kamp. Leo, kembali ke api unggun dan hubungi kami.'],
 dispatch:'Lily sudah aman. Air tinggal dua jeriken. Katanya kau tak perlu membalas dendam. Kalau kita mau hidup, pulihkan daya pusat pemurnian dari The Chip Fortress.'},
 {title:'Perjuangan Terakhir',site:'fortress',goal:'Lewati pasukan Kade di The Chip Fortress dan pulihkan suplai daya ke Bunker Zero.',requires:['fortress.complete','fortress.end'],evidence:'power',
 clue:'Jaringan cadangan • Pompa perlu 12 unit daya. Ada tiga bank terpisah. Alirkan tepat 12 tanpa memutus listrik klinik.',
 options:['Bank utara 7 + selatan 5','Bank selatan 5 + timur 6','Klinik 6 + timur 6'],correct:0,
 scene:['Kade|Matikan jalur cadangan. Kalau pemurni itu hidup, kita kehilangan kendali atas distribusi.','Leo|Terlambat. Lampu Bunker Zero sudah menyala.','Lily · Radio|Kamu sudah melakukan cukup banyak, Nak.','Leo|Aku tahu. Tapi kalau kita berhenti sekarang, mereka akan terus menguasai hidup kita.'],
 dispatch:'Kami menangkap sinyal dari bawah kamp. Hubungi aku sekali lagi untuk membuka koordinat pintu servis Bunker Zero.'},
 {title:'Harapan Terakhir',site:'zero',goal:'Tembus pertahanan terakhir, aktifkan pemurni dan sebarkan riset lewat jaringan Apex.',requires:['zero.known','zero.agnes','zero.complete','zero.end'],evidence:'public',
 clue:'Bunker Zero • Kade memutus sambungan pusat. Salinan riset tersimpan lokal. Jaringan Apex masih menjangkau setiap kamp. Pilih jalur distribusi.',
 options:['Kirim ke pusat Aether','Muat salinan Mika → Nyalakan pemurni → Siarkan via Apex','Hapus arsip lokal'],correct:1,
 scene:['Kade|Kau bisa membuka satu sumur. Siapa yang akan membangun sisanya?','Leo|Semua orang yang menerima ini.','Apex · Siaran terbuka|Pemurni aktif. Air layak minum. Salinan pertama diterima Dry Creek. Salinan kedua diterima Last Chance.','Leo|Mara, tutup kanal perusahaan. Biarkan kanal umum tetap terbuka. Aku pulang.'],
 dispatch:'Airnya sudah sampai di sini. Aether masih berdiri, tapi sekarang setiap kamp bisa membuat pemurninya sendiri.'}
]
export const checkpoint=(i:number)=>i===0?'debriefed':'act'+(i+1)+'.debriefed'
export const proof=(i:number)=>'hope.'+missions[i].evidence
export function current(has:(key:string)=>boolean){
  return missions.findIndex((_,i)=>!has(checkpoint(i)))
}
export function ready(i:number,has:(key:string)=>boolean){
  return i>=0 && current(has)===i && (i===0||has(proof(i-1))) && missions[i].requires.every(has)
}
export function scene(i:number){
  return missions[i].scene.map(l=>{const [speaker,text]=l.split('|');return {speaker,text}})
}
