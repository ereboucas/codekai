50. Write a program that asks for an amount and a list of comma-separated shares, and divides the amount in
proportion to the shares. The sum of the parts must be exactly the amount.

Rounding each part is not enough: 0.05 divided by 70 and 30 would become 0.04 and 0.02, creating one cent from nowhere.
Instead, round all the parts down and give the cents left, one by one, to the parts that lost the most in the
rounding. In case of a tie, the first one gets it.

Some test cases:

```
0.05 by 70,30 -> 0.04, 0.01
100.00 by 3,2,2 -> 42.86, 28.57, 28.57
100.00 by 1,1,1 -> 33.34, 33.33, 33.33
```
