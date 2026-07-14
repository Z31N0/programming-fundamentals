/*
# Battleship (partial exam)
Battleship (zeeslag) is a pen-and-paper game played on a field of 10 by 10.
Variables `a` and `b` contain such a field, which is represented in JavaScript as
an array of arrays.

Variable `a` contains the field on which all vessels are marked:
-  `_` implies empty, no vessel;
- a single letter implies a part of vessel;
- no other content is possible.

Variable `b` contains the field on which all attacks are marked:
-  `_` implies no attacks recorded;
- the letter 'x' implies successful attack;
- the letter 'o' implies failed attack;
- no other content is possible.

Write a program that computes two ratios:
- **Damage**: what amount of the fleets has been hit
    (the number of successful attacks divided by
    the total number of vessel(parts));
- **Efficiency**: what amount of the attacks was successful
    (number of successful attacks divided by total number of attacks);

Your programs should print these two ratios. Take a look at the tests to see what the formatting
should look like.

Example output:
Damage: 0.50
Efficiency: 0.50

Preparation:
- Read the given code in `assignment08_battleship_given_code.js`.
- Import at least the two fields `a` and `b` from that file, you can also import the string constants A, B, X, O if needed:
import { a, b, A, B, X, O} from "./assignment08_battleship_given_code.js";
*/
import io from "../../utils/io-for-pf.js";
import { a, b, A, B, X, O} from "./assignment08_battleship_given_code.js";

let Vessels = 0;

for (let i = 0; i < a.length; i++) {                             //total fleets
  for (let j = 0; j < a[i].length; j++) {
    const cell = a[i][j];
    if (cell === A || cell === B) {
      Vessels++;
    }
  }
}
let hitted = 0;
let missed = 0;
for (let i = 0; i < b.length; i++) {
  for (let j = 0; j < b[i].length; j++) {
    const cell = b[i][j];
    if (cell === X) {
      hitted++;
    } else if (cell === O) {
      missed++;
    }
  }
}

const damage = hitted / Vessels;
const Efficiency = hitted / (hitted + missed);

io.write("Damage: " + damage.toFixed(2));
io.write("Efficiency: " + Efficiency.toFixed(2));