72. Write a function that takes a number from 1 to 3999 and returns it in Roman numerals
(see https://en.wikipedia.org/wiki/Roman_numerals). This time the tests come first:
- write one test and run it, to see it fail
- write the simplest code that makes it pass
- improve the code, if needed, while all the tests still pass
- repeat with the next test

Some test cases, in a good order to follow:

```
1 -> I
3 -> III
5 -> V
4 -> IV
9 -> IX
14 -> XIV
90 -> XC
1994 -> MCMXCIV
3999 -> MMMCMXCIX
```
Numbers out of the range must result in an error.

As an extra challenge, write the function that does the opposite, also starting with the tests. Then write a test that
converts each number from 1 to 3999 to Roman numerals and back, and checks that it returns to the same number.
