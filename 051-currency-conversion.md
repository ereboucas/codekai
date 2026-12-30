51. Write a program that asks for an amount, a source currency and a target currency, and prints the converted amount.
Read the rates from a file with the value of one unit of each currency in Brazilian reais and its number of decimal
places. Not every currency has cents: the Japanese yen has no decimal places and the Kuwaiti dinar has 3.
For example, for a file with the contents
```
BRL,1,2
USD,5.4321,2
JPY,0.0347,0
KWD,17.6543,3
```
the program should print
```
100.00 USD = 543.21 BRL
100.00 USD = 15654 JPY
100.00 USD = 30.769 KWD
```
Round only the final result, never the values in between.

Then convert 1.00 BRL to USD and the result back to BRL. Where did the missing cents go?
