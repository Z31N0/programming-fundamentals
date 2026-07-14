"use strict";
/*
# Reverse Sequence
Write a program that reads five numbers (`int`) and
that outputs them in reverse order.

## Example:
### Input
    1
    2
    3
    4
    5

### Output:
    5
    4
    3
    2
    1
*/
import io from "../../utils/io-for-pf.js";

const num1 = parseInt(io.read("Num 1:"));
const num2 = parseInt(io.read("Num 2:"));
const num3 = parseInt(io.read("Num 3:"));
const num4 = parseInt(io.read("Num 4:"));
const num5 = parseInt(io.read("Num 5:"));

io.write(num5);
io.write(num4);
io.write(num3);
io.write(num2);
io.write(num1);

