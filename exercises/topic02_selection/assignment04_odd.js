/*
# Odd or Even
A number is even when it is divisible by two.
Make a program print `odd` or `even` depending on the input (`int`).

**Hint:** Use the `%`-operator.

## Examples
    > 2
    even

    > 3
    odd
*/
import io from "../../utils/io-for-pf.js";
const number = parseInt(io.read("The number that you want to check :"));
const odd = number % 2 === 0;
if (odd) {
  io.write("even");
} else {
  io.write("odd");
}
