# Basara • Uji tombol F2–F8

**Program uji ini belum memunculkan musuh di game.** Program hanya membaca tombol di jendela konsolnya sendiri dan menampilkan tingkat yang dipilih. Tidak perlu memasang game untuk mencobanya.

## Unduhan Windows 64-bit

- [Unduh UjiTombol.exe](https://github.com/kerja9410-tech/basara/raw/refs/heads/main/UjiTombol.exe) lalu buka, klik jendelanya, dan tekan F2 sampai F8. Tekan Esc untuk keluar. Program belum ditandatangani secara digital.
- [Unduh port asli dari krixsan](https://github.com/krixsan/Sengoku-Basara-2-Heroes-Port-PC/releases/tag/v1.0.0). Ekstrak ZIP dan buka Basara2_Launcher.exe dengan salinan game SLPM-66848 milikmu. Port dan game tidak disertakan di sini.

| Tombol | Pilihan uji |
|---|---|
| F2 | Prajurit |
| F3 | Elite |
| F4 | Kapten |
| F5 | Jenderal |
| F6 | Boss |
| F7 | Boss terkuat |
| F8 | Acak dari tingkat tersedia |

Semua tingkat tersedia dalam simulasi. Tingkat ini belum dipetakan ke karakter dalam game. [Dokumentasi mod port](https://github.com/krixsan/Sengoku-Basara-2-Heroes-Port-PC/blob/main/docs/MODS.md) hanya menjelaskan perubahan aset. Menaruh EXE di folder mods tidak mengaktifkan tombol dalam game.

## Pengembangan

[Lihat antarmuka C++](cpp/README.md). Uji logika dengan GCC atau Clang dari folder utama.

```sh
g++ -std=c++17 cpp/test.cpp -o test && ./test
```

Bangun program konsol Windows dengan Zig 0.13.0.

```sh
zig c++ -target x86_64-windows-gnu -std=c++17 -Os -s cpp/windows.cpp -o UjiTombol.exe
```
