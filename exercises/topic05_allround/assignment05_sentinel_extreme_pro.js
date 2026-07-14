/*
# Sentinel Extreme Pro
Keep on asking for input (`int`) until a zero is
entered or when 10 numbers have been entered.
Finally, print both the smallest and the largest
number that was entered (zero does not count).

If no numbers were entered (only zero), you should print two zeros.
*/
import io from "../../utils/io-for-pf.js";
let AskNum = parseInt(io.read("Enter a Num: "));
const Numbers = [0];
Numbers.push(AskNum);

for (let counter = 1; counter < 10; counter++) {
  if (AskNum !== 0) {
    AskNum = parseInt(io.read("Enter a Num: "));
    Numbers.push(AskNum);
  }
}


let Largest = Numbers[1];
let Smallest = Numbers[1];

for (let i = 0; i < Numbers.length; i++) {
  if (Numbers[i] < Smallest && Numbers[i] !== 0){
    Smallest = Numbers[i];
  } else if (Numbers[i] > Largest && Numbers[i] !== 0){
    Largest = Numbers[i];
  }
}

io.write(Smallest);
io.write(Largest);
