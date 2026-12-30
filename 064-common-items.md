64. Write a program that asks for two lists of comma-separated words and prints the words that are in both lists, the
ones that are only in the first and the ones that are only in the second. Each word must be printed only once, in the
order it first appears.
For example, if the user enters
```
rice,beans,milk,rice,coffee
milk,bread,coffee,bread
```
the program should print
```
both: milk,coffee
only first: rice,beans
only second: bread
```
Start with a function that takes a list and returns a new one without the repeated words.
