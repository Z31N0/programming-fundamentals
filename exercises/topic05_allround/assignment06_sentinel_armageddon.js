/*
# Sentinel Armageddon
Keep on asking for input (`int`) until a zero is entered or when
10 numbers have been entered. Finally, print *the index* of both
the smallest and the largest number that was entered (zero does not count).
The index of the first number is 1, the index of the second is 2, ...

Try not to use an array.

If no numbers were entered (only zero), you should print two zeros.
*/
import io from "../../utils/io-for-pf.js";

let smallestValue = null;
let largestValue = null;
let smallestIndex = 0;
let largestIndex = 0;
let AskNum = parseInt(io.read("Enter a Num: "));
let counter = 0;

// Loop until either 10 numbers are entered or zero is encountered
while (counter < 10 && AskNum !== 0) {
  counter++;

  // Initialize or update smallest and largest values and their indexes
  if (smallestValue === null || AskNum < smallestValue) {
    smallestValue = AskNum;
    smallestIndex = counter;
  }
  if (largestValue === null || AskNum > largestValue) {
    largestValue = AskNum;
    largestIndex = counter;
  }

  // Ask for the next number only if we haven’t reached the 10-number limit
  if (counter < 10) {
    AskNum = parseInt(io.read("Enter a Num: "));
  }
}

// Output results
if (counter === 0) {
  io.write(0);
  io.write(0);
} else {
  io.write(smallestIndex);
  io.write(largestIndex);
}
