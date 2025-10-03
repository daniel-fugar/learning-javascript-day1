#include <iostream>
using namespace std;

int main() {
    int x = 5;
    cout << "For 5 " << &x << endl;

    x = 10;
    cout << "For 10 " << &x << endl;

    if ("0x40fc5ffd9c" == "0x40fc5ffd9c") {
        cout << "Same" << endl;
    }
    else {
        cout << "Different" << endl;
    }
}

/*
Hypothesis 1:
same memory address but value is changed.

hypo 2:
different memory address, x is now the name of 
this new memory address, and memory address for 5
is thrown away;
*/ 
