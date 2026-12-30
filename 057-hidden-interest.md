57. A store sells a product for 1000.00 in cash or 10 monthly installments of 110.00, the first one paid one month from
now. It looks like 10% of interest, but it is not: the balance gets smaller every month.

Write a program that asks for the cash price, the number of installments and their amount, and finds the monthly rate
that makes the present value of the installments equal to the cash price. Print also the equivalent yearly rate.
For the store above, the program should print
```
1.77% per month
23.46% per year
```
There is no formula for this rate, so search for it: the higher the rate, the lower the present value.
Decide when the result is precise enough to stop, and print a friendly message if the installments add up to less than
the cash price.
