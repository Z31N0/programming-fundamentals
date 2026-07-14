/*
# Factorial
Ask for a positive number (``int``) as input and output its factorial.

The factorial of a number n is n! with n! = n * (n-1) * ... * 3 * 2 * 1

For negative numbers the factorial is not defined. In this case you can
simply print `does not compute`.

 */

import io from "../../utils/io-for-pf.js";
const AskNumber = parseInt(io.read("Write a positive number:"));
let fac = 1;
if (AskNumber < 0) {
  io.write("does not compute");
} else if (AskNumber === 0 || AskNumber === 1) {
  io.write(1);
} else {
  for (let i = 2; i <= AskNumber; i++) {
    fac *= i;
  }
  io.write(fac);
}
