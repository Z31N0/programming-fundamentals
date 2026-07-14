/*
# Factorial (II)
Ask for a number (`int`) as input and output its factorial.
Your program should keep on asking for input until a
positive number is entered.

## Example:
    > -6
    > -3
    > 4
    24
*/
import io from "../../utils/io-for-pf.js";
import {factorial} from "../topic06_functions/assignment01_remake.js";

let Number = parseInt(io.read("Enter a num: "));

while (Number < 0){
  Number = parseInt(io.read("Enter a num: "));
}

io.write(factorial(Number));