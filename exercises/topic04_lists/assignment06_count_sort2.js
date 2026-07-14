/*
# Count sort
Write a program that asks for numerical input (integers) between 0 and 99.
When the user inputs a number outside this interval
the program stops asking input.

Finally, print all the number that where entered from small to large.
Numbers that were entered multiple times are printed multiple times.

## Example
    > 3
    > 2
    > 1
    > 3
    > 5
    > 3
    > 1
    > -10
    1
    1
    2
    3
    3
    3
    5
*/
import io from "../../utils/io-for-pf.js";
const maxNum = 100;
const collection = new Array(maxNum).fill(0);

let input = parseInt(io.read());

while (input >= 0 && input <= 99) {
  collection[input]++;
  input = parseInt(io.read());
}
for (let i = 0; i < collection.length; i++) {
  for (let j = 0; j < collection[i]; j++) {
    io.write(i);
  }
}