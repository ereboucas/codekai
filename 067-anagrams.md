67. Anagrams are words written with exactly the same letters in a different order. Write a program that asks for a list
of comma-separated words and prints the groups of anagrams, one per line. Words without anagrams form their own group.
For example, if the user enters
```
listen,arc,silent,night,car,thing,enlist,dog
```
the program should print
```
listen,silent,enlist
arc,car
night,thing
dog
```

_Comparing each word to all the others works, but it is not needed. What do all the words of a group have in common that
could be used as the key of a dictionary?_
