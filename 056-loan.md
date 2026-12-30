56. Write a program that asks for the amount of a loan, the monthly interest rate and the number of months, and prints
the payment schedule. All the payments have the same value, given by
```
amount x rate / (1 - (1 + rate)^-months)
```
Each payment covers the interest on the balance of the previous month, and the rest reduces the balance.
For example, 1000.00 at 2% for 3 months should print
```
month  payment  interest  principal  balance
    1   346.75     20.00     326.75   673.25
    2   346.75     13.47     333.28   339.97
    3   346.77      6.80     339.97     0.00
TOTAL  1040.27     40.27    1000.00
```
The last payment absorbs the rounding differences, so the balance must end at exactly 0.00.
The program must also work when the rate is 0%.
