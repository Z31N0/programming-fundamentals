/*
# Average
Keep on asking for input (`float`) until a zero is entered.
Print the average of these (non-zero) inputs with 3 digits after
the decimal point.
Your program should print `no data` if the first input was a zero.

## Examples:

    > 1.4
    > -2.1
    > 3.0
    > -4
    > 0
    -0.425

    > 0
    no data

*/

import io from "../../utils/io-for-pf.js";
let sum = 0;
let count = 0;

let number = parseFloat(io.read("Enter a number:"));
if (number === 0) {
  io.write("no data");
} else {
  while (number !== 0) {
    sum += number;
    count++;
    number = parseFloat(io.read("Enter another number:"));
  }
  if (count > 0) {
    const average = sum / count;
    io.write(average.toFixed(3));
  }
}
