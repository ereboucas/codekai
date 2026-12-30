54. Write a program that asks for a yearly interest rate and prints the monthly rate in two ways, with 4 decimal places:
- nominal: the yearly rate is just divided by 12. Print also the rate really paid after 12 months of compound interest
- effective: the monthly rate that, compounded for 12 months, results in exactly the yearly rate

For example, 12% should print
```
nominal:   1.0000% per month, 12.6825% per year
effective: 0.9489% per month, 12.0000% per year
```

_The effective rate needs a 12th root. If your decimal type can't calculate it, find it by trial: guess a rate, check
whether it is too high or too low and narrow the range, as in the exercise 19._
