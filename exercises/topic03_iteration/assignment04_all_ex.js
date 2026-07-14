/*
# A range of numbers (exclusive)
Ask for a positive number (``int``) and print
all numbers (line by line) from 0 through the entered number (excluded)

## Example:
    > 3
    0
    1
    2

*/
import io from "../../utils/io-for-pf.js";
const AskNumber = parseInt(io.read("Write a positive number :"));
for (let i = 0 ; AskNumber > i; i++) {
  io.write(i);
}