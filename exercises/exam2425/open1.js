/*
# Open 1: Lets split this text

Schrijf de functies `findFirstIndex` en `takeChars`.
`findFirstIndex` verwacht een stuk tekst en een letter en geeft de
laagste index terug van de tekst waar die letter staat.

`takeChars` verwacht een stuk tekst en twee indexen en geeft
de letters tussen de twee indexen terug.

Schrijf nu ook de functie `split` die een stuk tekst en een scheidingsteken (letter, string van lengte 1)
verwacht en die alle "woorden" uit die tekst terug geeft.
Doe dit door zo weinig mogelijk nieuwe code te schrijven.
 */


export {findFirstIndex, takeChars, split};

function findFirstIndex(txt, char){
  let result = -1;
  for (let i = 0; i < txt.length; i++){
    if (txt[i] === char){
      result = i;
    }
  }
  return result;
}

function takeChars(txt, index1, index2){
  let result = "";
  for (let i = index1; i < index2; i++){
    result += txt[i];
  }
  return result;
}

function split(txt, splitChar){
  const result = [];
  let word = "";
  
  for (let i = 0; i < txt.length; i++) {

    if (txt[i] === splitChar) {
      result.push(word);
      word = "";
      const nextSection = takeChars(txt, i, txt.length - 1);
      return split(nextSection, splitChar);
    } else {
      word += txt[i];
    }
  }
}

console.log(split("zein fatayrji", " "));