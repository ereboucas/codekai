73. How to test a program that gives a different result each time it runs? Write tests for the guessing game of
exercise 19, which depends on a random number and on what the user types.

First, change the game so its rules are in a function that takes the secret number and a guess and returns the answer,
without drawing numbers, asking or printing anything. Then write a function that plays a whole game, given the secret
number and a list of guesses, and test it. For example, with the secret number 42 and the guesses 50,25,42 the result
must be
```
too large
too small
correct, 3 tries
```
Finally, test the function that draws the secret number. It is not possible to know the number, but it is possible to
check what must always be true: draw it 10000 times and make sure it is never out of the range from 1 to 100.

As an extra challenge, do the same with the diary of exercise 37: how to test the date and time written to the file?

_The tests must run without anyone touching the keyboard. If something is hard to test, receive it as a parameter
instead of getting it inside the function._
