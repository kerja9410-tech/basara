#pragma once
#include <random>
namespace trigger {
enum class Rank { soldier, elite, captain, general, boss, strongest };
enum class Result { ignored, unavailable, requested, failed };
using Spawn = bool (*)(Rank);
// Call from the game thread on a focused WM_KEYDOWN during play.
// The host resolves ranks against enemies available in the current stage.
inline Result onKey(unsigned vk, bool repeated, bool playing, unsigned available,
                    Spawn spawn, std::mt19937& random) {
    if (!playing || repeated || vk < 0x71 || vk > 0x77) return Result::ignored;
    unsigned index = vk - 0x71;
    if (!spawn || !(available & 63u)) return Result::unavailable;
    if (index == 6) {
        unsigned options[6], count = 0;
        for (unsigned i=0; i<6; ++i)
            if (available & (1u<<i)) options[count++] = i;
        index = options[std::uniform_int_distribution<unsigned>(0,count-1)(random)];
    }
    if (!(available & (1u<<index))) return Result::unavailable;
    return spawn(static_cast<Rank>(index)) ? Result::requested : Result::failed;
}
}
