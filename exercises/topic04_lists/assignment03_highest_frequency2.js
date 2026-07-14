/*
# Highest frequency (II)
Write a program that asks for numerical input (integers)
between 0 and 99.
When the user inputs a number outside this interval
the program stops asking input.

Finally, print the number that was entered the most.
You can print -1 if there was no valid input.
If multiple numbers apply, print the largest.

    > 3
    > 2
    > 1
    > 3
    > 5
    > 3
    > 1
    > -10
    3

    > 1
    > 3
    > 2
    > 1
    > 3
    > 5
    > 3
    > 1
    > 678
    3

    > 123
    -1
*/
import io from "../../utils/io-for-pf.js";
let EnterNumber = parseInt(io.read("Enter a number between 0-99: "));
const NumbersArray = [];
const frequency = {};

while (EnterNumber >= 0 && EnterNumber <= 99){
  NumbersArray.push(EnterNumber);
  EnterNumber = parseInt(io.read("Enter another number between 0-99: "));
}
for (let i = 0; i < NumbersArray.length; i++) {
  const IndexedNum = NumbersArray[i];
  if (frequency[IndexedNum]) {
    frequency[IndexedNum]++;
  } else {
    frequency[IndexedNum] = 1;
  }
}
let highestFrequency = -1;
let highestFrequencyNum = -1;
for (const number in frequency) {
  const intNumber = parseInt(number);
  if (frequency[number] > highestFrequency || (frequency[number] === highestFrequency && intNumber > highestFrequencyNum)) {
    highestFrequency = frequency[number];
    highestFrequencyNum = intNumber;
  }
}

io.write(highestFrequencyNum);
