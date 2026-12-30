52. Write a program that calculates how much a customer pays when changing the plan of a monthly subscription, which
is paid in advance on day 1. Ask for the date of the change and the monthly prices of the old and the new plan.
The customer gets a credit for the unused days of the old plan and pays for the same days of the new one. The day of
the change belongs to the new plan.
For example, changing from 49.90 to 99.90 on 2026-04-12 should print
```
Days: 19 of 30
Credit: 31.60
Charge: 63.27
To pay: 31.67
```
Use the real number of days of the month, including February in leap years. If the new plan is cheaper, print the
amount to be refunded.

_Multiply before dividing. The price of a single day, rounded to cents, and then multiplied by the number of days gives
a different result: try it with 99.90 and 20 days of a month with 31._
