/*
# Digit Swap
Read one number (`int`) as input.

If the number has exactly two digits, the program swaps both digits.
Otherwise, the number is printed as is.
The sign of the number is **always** preserved.

**Non-functional requirement:** The input is a number, do not try to convert it to a string.
**Hint:** The integer division does not exist in JavaScript.
You can simulate an integer division, however, by doing a regular (decimal)
division, and then "round the result to the floor" (naar beneden afronden).
This can be done in JavaScript using `Math.floor(x/y)`.

## Examples:
    > 1234
    1234

    > -1234
    -1234

    > -4
    -4

    > 6
    6

    > 34
    43

    > -12
    -21

    > -70
    -7
*/
import io from "../../utils/io-for-pf.js";
const number = parseFloat(io.read("enter the number :"));
const floor = Math.floor(number);
if (floor >= 10 && floor < 100){
  const lastNumber = floor % 10;
  const firstNumber = (floor - lastNumber) / 10;
  io.write(lastNumber * 10 + firstNumber);
} else if (floor <= -10 && floor > -100){
  const lastNumber = floor % 10;
  const firstNumber = (floor - lastNumber) / 10;
  io.write(lastNumber * 10 + firstNumber);
} else {
  io.write(number);
}


