60. The Tower of Hanoi has 3 pegs, A, B and C, and a pile of disks on peg A, from the largest at the bottom to the
smallest at the top. The goal is to move the pile to peg C, one disk at a time, never placing a disk over a smaller one
(see https://en.wikipedia.org/wiki/Tower_of_Hanoi).

Write a program that asks for the number of disks and prints the moves that solve the puzzle and how many they are.
For example, with 2 disks the program should print
```
A -> B
A -> C
B -> C
3 moves
```

_Use a recursive function, that is, a function that calls itself. Suppose you already know how to move all the disks but
the largest one: what is left to do? And when is there nothing to do?_
