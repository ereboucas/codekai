69. Write automated tests for the leap year function of exercise 58. A test calls the function with a known input and
compares the result with the expected one, without anyone having to read the screen. Cover at least these cases:
```
2024 -> leap year
2026 -> not a leap year
1900 -> not a leap year
2000 -> leap year
```
Running the tests should print something like
```
4 tests, 4 passed
```
Then break the function on purpose, by removing the rule of the years divisible by 100, and run the tests again.
Exactly one of them must fail, showing the input, the expected result and the result received.

_Use the test tools of your language. If it has none, write a small function that compares two values and prints
whether they are equal._
