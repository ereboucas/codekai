55. Money today is worth more than the same money in the future, because it can earn interest in the meantime.
The present value of an amount to be paid n months from now is
```
amount / (1 + rate)^n
```
Write a program that asks for the cash price of a product, the number and the amount of the monthly installments (the
first one is paid one month from now) and the monthly rate the customer earns on savings. Print the present
value of the installments and the best option. Round only the final sum.

Some test cases, for a cash price of 1150.00 or 3 installments of 400.00:

```
1% -> 1176.39, pay in cash
2% -> 1153.55, pay in cash
3% -> 1131.44, pay in installments
```
