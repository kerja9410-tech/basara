# Bukti pengujian BASARA

Versi game yang diuji adalah dcf75f7. Perubahan setelahnya menyangkut pengujian dan dokumentasi.

## Build Windows

[Hasil pengujian GitHub Actions](https://github.com/kerja9410-tech/basara/actions/runs/49674146686) mencakup kompilasi TypeScript, tes misi dan Live, pembuatan installer NSIS dan aplikasi portable, lalu peluncuran versi portable hingga menu dan verifikasi render WebView2.

| ZIP artefak | SHA-256 dari GitHub Actions |
|---|---|
| [BASARA-Windows-x64](https://github.com/kerja9410-tech/basara/actions/runs/49674146686/artifacts/16941439678) | 94c88e3e314b361766d43aa6f8f2ac668ecee456f130a87ee4f35fc5ef9863cd |
| [BASARA-portable-x64](https://github.com/kerja9410-tech/basara/actions/runs/49674146686/artifacts/16943815364) | 55a8d740eb2ea5131302060db9925de0cca5094ab3ed77fa9a7c26db2bffa20c |

GitHub menyimpan artefak untuk waktu terbatas. Bila perlu, jalankan workflow BASARA Windows lagi pada branch develop/last-hope.

## Uji interaksi

- Chromium WebGL2 menampilkan menu, membuka pengaturan Live, memulai profil baru, menampilkan tujuh halaman prolog, dan menyimpan progres terpisah.
- node scripts/dev/basara-live-test.mjs memeriksa penolakan konflik dan duplikat, penyimpanan konfigurasi, serta antrean simulasi dan tombol default. node tests/campaign.mjs menguji 25 efek dengan layanan dunia tiruan. Keduanya belum mengukur pengiriman event siaran langsung.
- node tests/radio.mjs memeriksa pembatalan, jawaban salah, pengulangan, penutupan tiap bab, dan kredit. Kondisi bunker diberikan oleh skrip.
- Percobaan lintasan awal menghasilkan 192/193. Tes Noor membaca kondisi sebelum waktunya. Skrip kini menunggu flag spire.noor.ready hingga 30 detik. Kondisi kelulusan tetap sama.

Hasil pengulangan akhir adalah [193 dari 193 pemeriksaan lolos](campaign.txt). Skenario melewati delapan bunker di dunia 3D dengan render dinonaktifkan, minigame dijawab otomatis, dan teleportasi. Tidak ada tambahan poin keahlian atau persediaan dari skrip dalam rute ini. Uji ini tidak mewakili semua pilihan cerita, kinerja GPU, atau durasi bermain secara manual.

## Perbandingan kamp

![Menu BASARA](title.png)

Jalankan node scripts/dev/basara-compare.mjs 5191 5190 dengan versi baru pada port 5191 dan sumber asli pada port 5190. Chromium memakai SwiftShader tanpa GPU perangkat, WebGL2, 960 × 540, mode low dan badai dinonaktifkan. Autostart melewati prolog sehingga air pada HUD dapat berbeda dari permainan baru normal. Waktu simulasi dikunci ke 17.30. Delapan frame per sampel hanya berguna untuk diagnosis lingkungan ini. Beban CPU dari proses lain, cache, pemuatan font, serta variasi pengambilan sampel membatasi perbandingan. Jangan memperkirakan performa Windows dari hasil ini.

![BASARA di Last Chance](basara.png)

![Sumber awal di Last Chance](original.png)

| WebGL2, kamera sekitar (-138, 3.443, 118) | Waktu per frame | FPS perkiraan | Heap JavaScript |
|---|---:|---:|---:|
| Sumber awal 4a4c8ca | 3.211 ms | 0,31 | 292 MB |
| BASARA dcf75f7 | 5.768 ms | 0,17 | 249 MB |

Geometri pompa dan atap, tebing, pencahayaan dan bayangan tampak konsisten pada sudut pandang ini. Server dev sumber awal menolak sebagian font lokal sehingga tipografi tidak setara. BASARA memakai build produksi saat simulasi rute lain juga berjalan. Beban CPU berbeda saat pengambilan sampel. Waktu frame BASARA lebih lama dalam pengamatan ini. Ulangi pada GPU Windows yang sama, dengan beban stabil dan lebih banyak frame sebelum menyimpulkan adanya regresi atau menyatakan performa setara.
