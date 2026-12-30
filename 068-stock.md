68. Write a program that controls the stock of a store. Each product has a name, a quantity and a unit price, and the
user can
- add units of a product, informing the price if it is a new one
- remove units of a product
- print the stock, in alphabetical order, with the total value

For example, the stock may be printed as
```
notebook   12 x 8.90 = 106.80
pen       100 x 1.25 = 125.00
TOTAL                  231.80
```
Removing more units than available or a product that does not exist must print a friendly message and leave the stock
unchanged. Write one function for each operation.

_Use a dictionary of products where each value is another dictionary or a structure. Remember exercise 46 when choosing
the type of the price._
