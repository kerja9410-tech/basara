#include "trigger.hpp"
#include <cassert>
#include <iostream>
using namespace trigger;
int last=-1, calls=0;
bool record(Rank r){ ++calls; last=int(r); return true; }
int main(){
    std::mt19937 rng(42);
    for(unsigned key=0x71;key<=0x76;key++){
        assert(onKey(key,false,true,63,record,rng)==Result::requested);
        assert(last==int(key)-0x71);
    }
    assert(onKey(0x71,true,true,63,record,rng)==Result::ignored);
    assert(onKey(0x72,false,false,63,record,rng)==Result::ignored);
    assert(onKey(0x70,false,true,63,record,rng)==Result::ignored);
    assert(onKey(0x71,false,true,2,record,rng)==Result::unavailable);
    assert(onKey(0x77,false,true,0,record,rng)==Result::unavailable);
    assert(onKey(0x77,false,true,63,nullptr,rng)==Result::unavailable);
    assert(calls==6);
    for(int i=0;i<100;i++){
        assert(onKey(0x77,false,true,18,record,rng)==Result::requested);
        assert(last==1 || last==4);
    }
    std::cout<<"Uji pemetaan F2-F8 lulus (simulasi).\n";
}
