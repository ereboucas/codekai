70. Mistakes like to hide in unusual inputs. Write a function that takes the total of a bill and the number of people
and returns a list with how much each one pays, as in exercise 49, and write tests for it. Cover at least these cases:
```
100.00 by 3 -> 33.34, 33.33, 33.33
100.00 by 1 -> 100.00
0.05 by 3 -> 0.02, 0.02, 0.01
0.02 by 3 -> 0.01, 0.01, 0.00
100.00 by 0 -> error
```
Then write a test that checks the rules instead of the answers: for 200.00 split by any number of people from 1 to 50,
the parts must add up to exactly the total, and no one can pay more than one cent above the others.

To find out whether your tests are good, replace the calculation by total / people rounded to 2 decimal places.
Which tests fail? Which ones still pass, and why?
