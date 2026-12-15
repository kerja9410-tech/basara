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
 {title:'Dalam Pengawasan',site:'panopticon',goal:'Hindari kamera dan buka arsip pengawasan untuk melacak kendaraan 17.',requires:['panopticon.complete'],evidence:'location',
 clue:'Arsip • Kendaraan 17 melewati kamera utara pukul 08.13. Perjalanan ke pintu tahanan empat menit. Pilih bingkai kedatangan.',
 options:['08.09','08.13','08.17'],correct:2,
 scene:['Leo|Itu syal Ibu, tersangkut di pintu belakang. Perbesar tulisan di gedungnya.','Mara Voss|Cloud Cathedral. Sayap tahanan. Pintu itu hanya menerima kredensial tingkat riset.','Leo|Di daftar peneliti ada nama Ayah. Aku akan cari perangkatnya di lab dulu.'],
 dispatch:'Laboratorium Mika di Alignment Spire, di sebelah timur. Ambil perangkatnya sebelum menuju pusat data.'}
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
