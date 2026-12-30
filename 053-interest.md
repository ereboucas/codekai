53. Write a program that asks for an amount, a monthly interest rate and a number of months, and prints the balance of
each month with simple interest (always calculated on the initial amount) and with compound interest (calculated on
the balance of the previous month). Round the interest every month, as a bank statement does.
For example, 1000.00 at 1.5% for 12 months should print
```
month   simple   compound
    1  1015.00    1015.00
    2  1030.00    1030.23
    3  1045.00    1045.68
...
   12  1180.00    1195.63
```
Then calculate the final compound balance directly, with the formula amount x (1 + rate)^months, rounding only at
the end. The result is 1195.62. Which one is right?
