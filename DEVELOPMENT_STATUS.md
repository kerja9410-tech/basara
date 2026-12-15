# BASARA · Status pengembangan

## Sumber dan pemulihan

- Sumber awal Bunker Busters 1.2.0 pada 4a4c8ca. Cabang cadangan backup/pre-last-hope. Cabang kerja develop/last-hope. Jangan menimpa main atau menyamakan kembali save kedua game.
- Kode cerita berada di src/content/hope.ts. Game.ts menghubungkannya ke aktivitas bunker, minigame, radio dan checkpoint. Story.ts, story.ts dan quests.ts mempertahankan sistem jurnal dan misi lama. Kunci penyimpanan baru basara.hope.save.v1.
- Sistem grafis Three.js, WebGPU/WebGL2, fisika Rapier, model dan lingkungan lama tetap dipakai. FieldUnit.ts menambah perangkat di setiap bunker. Family.ts menggambar potret dalam dialog. Suara keluarga memakai sintesis lokal jika tersedia suara id-ID. Tanpa suara lokal, gunakan teks.
- Live.ts menangani 25 pintasan. Efek kesehatan sementara di State.ts dan senja visual di Atmosphere.ts tidak disimpan sebagai kondisi permanen. Tidak ada koneksi langsung ke akun siaran.
- Workflow basara.yml menghasilkan installer NSIS dan portable x64. Aplikasi memakai identitas desktop sendiri dan tidak menawarkan updater game sumber.

## Verifikasi dan kelanjutan

Jalankan tes dari BASARA.md. Uji rute simulasi dari server dev dengan perintah berikut.

    SIM_ONLY=1 WARM_RELOAD=1 GPU_MODE=soft node scripts/dev/campaign-test.mjs

Mode SIM_ONLY menonaktifkan gambar 3D untuk pengujian. WARM_RELOAD membuka ulang save melalui menu pada halaman yang sama. Tanpa kedua variabel, skrip melakukan render dan memuat ulang halaman. Skrip memakai teleportasi, jawaban otomatis untuk minigame dan dialog, serta bantuan persediaan dan keahlian. Ukur durasi 90–120 menit secara terpisah dalam permainan tanpa bantuan.

Kriteria yang masih perlu dibuktikan meliputi playtest manual setiap rute dan pilihan, pembandingan FPS, frame time, memori dan tampilan di posisi kamera serta cuaca yang sama, uji TikTok Live dari aplikasi eksternal, dan uji instalasi serta penghapusan di Windows bersih. Periksa sisa dialog, hint, dan rekaman dari cerita lama sebelum rilis final. Evakuasi Lily memakai rangkaian checkpoint dan dialog. Tidak ada model pengikut bebas. Target rilis akhir belum disahkan.

## Hasil terakhir

Build dcf75f7 berhasil pada runner Windows. Peluncuran portable mencapai menu dan menggambar frame. Rute simulasi delapan bab melalui radio dan 16 kali Continue lulus 193/193 pemeriksaan setelah penyesuaian waktu tunggu tes Noor. Lihat [bukti pengujian](docs/qa/README.md) dan [log](docs/qa/campaign.txt). Uji keyboard di Chromium juga lolos. Gunakan BASARA.md sebagai petunjuk pemain. Lanjutkan dari cabang kerja yang sama dengan playtest pemain tanpa bantuan dan pengujian aplikasi siaran terpisah.
