46. Write a program that starts with zero, adds 0.10 ten times using floating point numbers (float or double), prints
the result with 20 decimal places and tells whether it is equal to 1. Then do the same with a decimal type.
The program should print
```
float:   0.99999999999999988898 is not equal to 1
decimal: 1.00000000000000000000 is equal to 1
```
Floats are stored in binary, and 0.10 has no exact representation in binary, just as 1/3 has none in decimal.
Print the float 0.10 with 20 decimal places to see the value that is really stored. Which amounts of cents, from
0.01 to 0.99, can a float store exactly?

_If your language has no decimal type, use a library or store the amount in cents as an integer. Create decimals from
strings, not from floats, otherwise the error comes along. From this exercise on, floats are not allowed: neither for
amounts nor for rates._
