62. Write a function that takes a list of numbers and sorts it in ascending order. Use it in a program that asks for a
list of comma-separated numbers and prints the list after each change, so it is possible to follow the algorithm.

There are many ways of sorting. One of them is to find the lowest number and swap it with the first one, then find the
lowest of the remaining numbers and swap it with the second one, and so on. For example, 5,2,4,1 should print
```
5,2,4,1
1,2,4,5
```
Test it also with repeated numbers, a list already sorted, a list with a single number and an empty list.

Then remove the printing and measure the time to sort 1000, 2000 and 4000 random numbers. What happens to the time when
the size of the list doubles?

_Use of sorting functions of the language is not allowed_
