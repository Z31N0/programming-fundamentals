/*
# A range of numbers (where to start)
Ask for a positive number (``int``) and print
all numbers (line by line) from 1 through the entered number (included)

## Example:
    > 3
    1
    2
    3
*/
import io from "../../utils/io-for-pf.js";
const AskNumber = parseInt(io.read("Write a positive number :"));
for (let i = 1 ; AskNumber >= i; i++) {
  io.write(i);
}