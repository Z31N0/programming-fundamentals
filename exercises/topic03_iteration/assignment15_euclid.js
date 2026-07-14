/*
# Euclid
Write a program that reads two positive integers (no need to check the input).
Print out the largest divisor that both numbers have in common
(the greatest common divisor, GCD or "grootste gemene deler")

**Hint:** use Euclid's algorithm:
    https://en.wikipedia.org/wiki/Euclidean_algorithm
    https://nl.wikipedia.org/wiki/Algoritme_van_Euclides#Het_algoritme
*/
import io from "../../utils/io-for-pf.js";
let number1 = parseInt(io.read("-Enter first number: "));
let number2 = parseInt(io.read("-Enter second number: "));
while (number2 !== 0) {
  const temporary = number2;
  number2 = number1 % temporary;
  number1 = temporary;
}
io.write(number1);
