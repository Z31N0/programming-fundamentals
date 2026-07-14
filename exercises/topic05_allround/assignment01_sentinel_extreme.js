/*
# Sentinel Extreme
Keep on asking for input (`int`) until a zero is entered.
Finally, print both the smallest and the largest number
that was entered (zero does not count).

If no numbers were entered (only zero), you should print two zeros.

## Example:
    > -1
    > -2
    > 0
    -2
    -1
*/
import io from "../../utils/io-for-pf.js";
import {max} from "../topic08_exam_like/measurements-summarize/exam2223_v2.js";
import {min} from "../topic08_exam_like/measurements-summarize/exam2223_v2.js";

let AskNumber = parseInt(io.read("Enter a num: "));
const Numbers = [];
let Onlyzeros = true;

while (AskNumber !== 0) {
  Numbers.push(AskNumber);
  AskNumber = parseInt(io.read("Enter another num: "));
}

for (let i = 0; i < Numbers.length; i++) {
  if (Numbers[i] !== 0) {
    Onlyzeros = false;
  }
}

if (Onlyzeros === false ) {
  io.write(min(Numbers));
  io.write(max(Numbers));
} else {
  io.write(0);
  io.write(0);
}