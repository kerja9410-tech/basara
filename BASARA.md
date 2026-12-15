# BASARA · The Last Hope

Pilih **New Game**, tentukan keahlian Leo dan pilih **Mulai prolog**. Setelah bangun, cari persediaan di pendingin belakang pompa. Ikuti tujuan bab di sudut layar dan jurnal. Buka fasilitas, periksa perangkat Aether, kumpulkan isi ruang penyimpanan, dan tuntaskan keputusan setempat. Setelah memulihkan bukti, kembali ke api unggun Last Chance dan pilih **Radio Mara**. Jika pemulihan terputus, gunakan radio lagi. Setelah bab 7, hubungi Mara sekali lagi untuk menerima koordinat palka.

## Windows

Di Actions → BASARA Windows, pilih run berhasil pada cabang develop/last-hope. Unduh BASARA-Windows-x64 lalu ekstrak dan jalankan BASARA-setup-x64.exe, atau ekstrak BASARA-portable-x64 dan jalankan BASARA.exe. Versi portable memerlukan WebView2. Berkas ini belum ditandatangani. Pertahankan LICENSE dan licenses.txt bersama distribusi.

## Blessfinity dan TikTok Live

1. Di layar judul atau saat jeda, buka **Blessfinity Live**.
2. Pilih tombol di baris efek lalu tekan pintasan baru. Hindari pintasan sistem operasi. Tombol bawaan memakai Shift + Alt + A sampai Y sesuai urutan daftar.
3. Di aplikasi siaran, pasangkan masing-masing event dengan kombinasi tombol yang sama. Beri fokus pada jendela game. Integrasi menerima penekanan tombol lokal. Tidak ada login TikTok atau koneksi API di dalam game.
4. Saat jeda, pilih **Uji**, tutup panel dan lanjutkan permainan. Periksa pemberitahuan LIVE. Efek ditunda saat menu atau dialog aktif. Batas antrean lima, jeda global dua detik, jeda tiap efek 15 detik, maksimal tiga efek berdurasi sekaligus. Patroli tidak ditambahkan di dalam bunker atau dekat kamp.

| Tombol | Bantuan | Tombol | Gangguan | Tombol | Netral |
|---|---|---|---|---|---|
| A | Kesehatan | K | Patroli | U | Suara |
| B | Air | L | Kesehatan turun | V | Cahaya |
| C | Ransum | M | Air turun | W | Pesan tetap |
| D | Amunisi | N | Pandangan kabur | X | Cuaca |
| E | Perlindungan | O | Gerak lambat | Y | Senja |
| F | Kecepatan | P | Badai pasir | | |
| G | Medkit | Q | Lampu redup | | |
| H | Peralatan | R | Stamina turun | | |
| I | Stamina | S | Amunisi turun | | |
| J | Petunjuk | T | Alarm terdekat | | |

## Pengembangan

Gunakan Node 24 dan npm ci, lalu npm run dev dan buka /play/. Uji dengan node tests/hope.mjs, node tests/campaign.mjs dan node tests/radio.mjs saat server dev aktif. Untuk pengujian judul, jalankan npm run build, npx vite preview --port 5191, lalu node tests/title.mjs pada terminal lain. Chromium dibutuhkan untuk pengujian browser. Untuk Windows lokal siapkan Rust dan prasyarat Tauri v2 lalu jalankan npx tauri build --bundles nsis.

Kode dasar Bunker Busters © 2026 L0nE-F0x, MIT. Izin distribusi model karakter, hewan, dan rekaman suara dikonfirmasi pemilik proyek dalam percakapan. Aset tersebut tetap tunduk pada hak terpisah. Konfirmasi izin ini tidak memberikan lisensi MIT atas aset.
