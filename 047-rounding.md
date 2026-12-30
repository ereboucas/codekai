47. Write a program that asks for a positive amount and prints it rounded to 2 decimal places in three ways:
half up (a tie goes up), half even (a tie goes to the even digit, also known as banker's rounding) and
down (the extra digits are dropped).

Some test cases:

```
2.345 -> half up: 2.35, half even: 2.34, down: 2.34
2.355 -> half up: 2.36, half even: 2.36, down: 2.35
1.005 -> half up: 1.01, half even: 1.00, down: 1.00
```
Then round 1.005 and 2.355 half up again, now storing them as floats. Why are the results different?

_In the next exercises, round half up to 2 decimal places unless told otherwise._
