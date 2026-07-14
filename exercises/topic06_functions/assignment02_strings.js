
/*
# Basic text functions
Write the functions
`isDigit`,
`toUpper`,
`toLower`,
`isAlpha`,
`isInt`, and
`trim`.
All these functions should be written such that the tests succeed.
The goal of this exercise is to create a lot of
small helper functions and to re-use them.

You can make use of `char2ascii` and `ascii2char`
that respectively turn a character into an integer, and vice versa.

First play with these two functions until you understand how they work.
Then try to write a function `isBetween` this function can be used
to make extreme simple implementations of `isDigit` (0-9) and `isAlpha` (a-z and A-Z).

Further, for `trim`, you can make use of `isWhitespace`. Which might come in
handy, since the `trim` function should remove all leading and trailing whitespaces,
but should the whitespaces in between.
*/

function isWhitespace (ch) {
  return ch === " " || ch === "\t" || ch === "\r" || ch === "\n";
}

function char2ascii (ch) {
  if (ch.length !== 1) { // expects strings of length one!
    return -1;
  }

  return ch.charCodeAt(0);
}

function ascii2char (n) {
  return String.fromCharCode(n);
}

function isDigit (input) {
  const Convert = char2ascii(input);
  return !(Convert < 48 || Convert > 57);
}

function toUpper (input) {
  const array = [];
  let results = "";
  for (let i = 0; i < input.length; i++) {
    array.push(input[i]);
  }
  for (let i = 0; i < array.length; i++) {
    array[i] = char2ascii(array[i]);
    if (array[i] >= 97 && array[i] <= 122) {
      array[i] = array[i] - 32;
    }
    array[i] = ascii2char(array[i]);
    results += array[i];
  }
  return results;
}

function toLower (input) {
  const array = [];
  let results = "";
  for (let i = 0; i < input.length; i++) {
    array.push(input[i]);
  }
  for (let i = 0; i < array.length; i++) {
    array[i] = char2ascii(array[i]);
    if (array[i] >= 65 && array[i] <= 90) {
      array[i] = array[i] + 32;
    }
    array[i] = ascii2char(array[i]);
    results += array[i];
  }
  return results;
}

function isAlpha (chr) {
  const checkForLetter = char2ascii(chr);
  return !(checkForLetter < 65 || checkForLetter > 90 && checkForLetter < 97 || checkForLetter > 122);
}

function isInt(chr) {
  let startIndex = 0;
  while (chr[startIndex] === " ") {
    startIndex++;
  }
  if (chr[startIndex] === "+" || chr[startIndex] === "-") {
    startIndex++;
  }
  while (chr[startIndex] === " ") {
    startIndex++;
  }
  if (startIndex >= chr.length) {
    return false;
  }
  
  for (let i = startIndex; i < chr.length; i++) {
    const ascii = char2ascii(chr[i]);
    
    if (chr[i] === ".") {
      return false;
    }
    
    if (chr[i] === " ") {
      for (let j = i + 1; j < chr.length; j++) {
        if (chr[j] !== " ") {
          return false;
        }
      }
      break;
    }

    if (ascii < 48 || ascii > 57) {
      return false;
    }
  }

  return true;
}

function trim(input) {
  let result = "";
  let startIndex = 0; // to index the leading white spaces
  let endIndex = input.length - 1; // to index the tailing white spaces

  // count until u find a character
  while (startIndex < input.length && isWhitespace(input[startIndex])) {
    startIndex++;
  }
  // count in reverse until u see a character
  while (endIndex >= startIndex && isWhitespace(input[endIndex])) {
    endIndex--;
  }
  // add from the first letter (inc. spaces) until last character to results
  for (let i = startIndex; i <= endIndex; i++) {
    result += input[i];
  }
  return result;
}

export {
  isWhitespace, // given
  char2ascii, // given
  ascii2char, // given
  isDigit,
  toUpper,
  toLower,
  isAlpha,
  isInt,
  trim,
};
