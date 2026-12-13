# Trigger F2-F8
Modul input C++ untuk pengembang. Belum terhubung ke game dan tidak dapat dipasang lewat folder mods.
F2 prajurit, F3 elite, F4 kapten, F5 jenderal, F6 boss, F7 terkuat, F8 acak dari tingkat yang tersedia. Kategori usulan ini belum dipetakan ke ID musuh.
Uji dengan `g++ -std=c++17 test.cpp -o test` lalu jalankan test.
Integrasi membutuhkan kode atau API dari pengembang port. Saat WM_KEYDOWN di jendela game, teruskan wParam sebagai vk, bit 30 lParam sebagai repeated, status permainan aktif, mask tingkat tersedia (bit 0 sampai 5), fungsi untuk memanggil musuh bawaan sebagai lawan dan generator acak persisten. Jalankan pada thread game. test.cpp hanya mencatat permintaan.
