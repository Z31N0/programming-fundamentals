/*
# Count sort
Write a program that asks for numerical input (integers) between 0 and 99.
When the user inputs a number outside this interval
the program stops asking input.

Print all the numbers that where entered, from small to large.
Numbers that were entered multiple times, however, are only printed once.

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
    2
    3
    5
*/
import io from "../../utils/io-for-pf.js";


let EnterNumber = parseInt(io.read("Enter a number between 0-99: "));
const NumbersArray = new Array(100).fill(false);


while (EnterNumber >= 0 && EnterNumber <= 99) {
  NumbersArray[EnterNumber] = true;
  EnterNumber = parseInt(io.read("Enter another number between 0-99: "));
}
for (let i = 0; i < 100; i++) {
  if (NumbersArray[i]){
    io.write(i);
  }
}