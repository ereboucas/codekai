63. Write a function that takes a sorted list and a number and returns the position of the number in the list, starting
from 0. Instead of going through the whole list, look at the number in the middle: if it is not the right one, half of
the list can be discarded. Repeat until the number is found or there is nothing left to search.
Print also how many numbers of the list were looked at.

Some test cases, for the list 3,8,15,21,34,42,57:

```
42 -> position 5, looked at 2 numbers
20 -> not found, looked at 3 numbers
```
How many numbers have to be looked at, in the worst case, in a list of 1 million numbers?
