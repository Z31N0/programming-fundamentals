/*
Objects can be used to represent 'dictionary' like data, whose main purpose is looking up data,
but you will also have to store new data and occasionally remove some. These objects are usually
homogeneous: all keys are the same type, but all values have the same type as well.

Write a function `countLetters` that takes a piece of text as input and produces an object that
contains the frequency for each letter. This function is case-insensitive, and does not consider
punctuations, numbers and/or any other special characters.

Second, write a function `popMostFrequent` that, given a frequency table of letters, computes the most frequent one.
As a result the frequency table should be updated such that the most frequent letter is removed.

Finally, write a function `orderLettersByFrequency` that, given a piece of text, returns all the letters it contains in
order of frequency (i.e., the most frequent letter first). We could use "array" as return-type, but because all the elements are "chars" (letters),
we can also use a string as return type. (on an exam it would be your job to deduce this requirement from the tests.)
*/
import {toLower} from "../topic06_functions/assignment02_strings.js";

function countLetters(text) {
  const counter = {};
  for (let i = 0; i < text.length; i++) {
    const char = toLower(text[i]);
    if (char >= "a" && char <= "z") {
      if (counter[char] === undefined) {
        counter[char] = 1;
      } else {
        counter[char]++;
      }
    }
  }
  return counter;
}

function orderLettersByFrequency(text) {
  // Step 1: Count letter frequencies
  const counter = countLetters(text);

  // Step 2: Convert object to an array of [letter, frequency] pairs
  const entries = [];
  for (const key in counter) {
    entries.push([key, counter[key]]);
  }

  // Step 3: Sort by frequency (descending)
  for (let i = 0; i < entries.length; i++) {
    for (let j = 0; j < entries.length - 1; j++) {
      if (entries[j][1] < entries[j + 1][1]) {
        const temp = entries[j];
        entries[j] = entries[j + 1];
        entries[j + 1] = temp;
      }
    }
  }

  // Step 4: Extract and return only the letters (keys)
  let result = "";
  for (let i = 0; i < entries.length; i++) {
    result += entries[i][0];
  }

  return result;
}

function popMostFrequent(frequencyTable) {
  // Step 1: Find the most frequent letter
  let mostFrequentLetter = null;
  let maxFrequency = 0;

  for (const letter in frequencyTable) {
    if (frequencyTable[letter] > maxFrequency) {
      mostFrequentLetter = letter;
      maxFrequency = frequencyTable[letter];
    }
  }

  // Step 2: Remove the most frequent letter from the frequency table
  if (mostFrequentLetter !== null) {
    delete frequencyTable[mostFrequentLetter];
  }

  // Step 3: Return the most frequent letter
  return mostFrequentLetter;
}


export {countLetters, orderLettersByFrequency, popMostFrequent};
