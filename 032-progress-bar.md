32. Write a program that copies a file in small blocks and displays a progress bar while copying.
The bar must be updated in place, on a single line. For example, halfway through the copy it should look like
```
[####################--------------------]  50%
```

The copy must be identical to the original, including for files that are not text, such as images.

_Small files are copied too fast to see the bar moving. Use a large file or add a short pause after each block._
