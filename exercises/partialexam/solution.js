import {examples} from "./data.js";
import io from "../../utils/io-for-pf.js";

const example  = examples[parseInt(io.read("Welk voorbeeld "))];


/*

Plaats eerst de files zoals geoefend: de data en solution file onder
excercies > partialexam
en de test file onder
test

Bij het indienen op LEHO dien je enkel DEZE file in.

Opgave:
Gegeven is een datastructuur met sterren en spaties.
Pas deze aan zodat geen enkele rij evenveel of minder sterren bevat dan de voorgaande.
Je mag enkel sterren toevoeger, maar voeg zo weinig mogelijk sterren toe.

Druk de datastructuur af voor en na de aanpassing.

Bij het afdrukken print je GEEN overbodige spaties.

*
******
********
******** <-- niet okee: twee treden ineens
**************
******************
********************

*
******
********
******     <-- niet okee: inspringen !
**************
******************
********************

In de file data.js vind je enkele voorbeelden. Deze voorbeelden zijn ook reeds geïmporteerd in deze file en op
basis van de user input wordt één voorbeeld geladen in de variabele 'example'.


for (let i = 0; i < example.length; i++){
  io.write(example[i]);
}
*/
const Star = "*";
const RowNumber = [];

for (let row = 0; row < example.length; row++) {
  let CounterStarsPerRow = 0;
  for (let col = 0; col < example[row].length; col++) {
    const cell = example[row][col];
    if (cell === Star) {
      CounterStarsPerRow++;
    }
  }
  RowNumber.push(CounterStarsPerRow);
}

for (let i = 0; i < RowNumber.length; i++){
  let output = "";
  for (let j = 0; j < RowNumber[i]; j++){
    output += "*";
  }
  io.write(output);
}

for (let i = 0; i < RowNumber.length; i++){

  while (RowNumber[i] > RowNumber[i + 1] || RowNumber[i] === RowNumber[i + 1]) {
    RowNumber[i + 1]++;
  }
}

io.write("");

for (let i = 0; i < RowNumber.length; i++){
  let output = "";
  for (let j = 0; j < RowNumber[i]; j++){
    output += "*";
  }
  io.write(output);
}

