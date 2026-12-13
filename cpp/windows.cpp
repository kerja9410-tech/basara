#include "trigger.hpp"
#include <conio.h>
#include <cstdio>
#include <ctime>

static bool show(trigger::Rank rank) {
    const char* names[] = {"Prajurit", "Elite", "Kapten", "Jenderal", "Boss", "Boss terkuat"};
    std::printf("Uji: %s\n", names[static_cast<unsigned>(rank)]);
    return true;
}

int main() {
    std::mt19937 random(static_cast<unsigned>(std::time(nullptr)));
    std::puts("Uji keyboard saja. Belum terhubung ke game.\n"
              "F2 Prajurit | F3 Elite | F4 Kapten | F5 Jenderal\n"
              "F6 Boss | F7 Boss terkuat | F8 Acak | Esc Keluar");
    for (;;) {
        const int first = _getch();
        if (first == 27) return 0;
        if (first != 0 && first != 224) continue;
        const int code = _getch();
        if (code >= 60 && code <= 66)
            trigger::onKey(0x71 + code - 60, false, true, 63, show, random);
    }
}
