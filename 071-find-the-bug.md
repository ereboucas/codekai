71. The function below should return the second greatest number of a list. Repeated numbers count only once, so for
9,9,5 the result must be 5.
```
function second_greatest(list)
    first = 0
    second = 0
    for each number in list
        if number > first
            second = first
            first = number
    return second
```
Its author tested it with 1,2,3, got 2 and went home. But there is more than one bug in it.

Translate the function to your language exactly as it is. For each bug, write a test that fails because of it, and only
then fix the function. At the end all the tests must pass, including the one with 1,2,3.
What should the function do if the list doesn't have two different numbers? Decide and write a test for it.

_Keep the tests after fixing the bugs: they make sure the same mistakes will not come back._
