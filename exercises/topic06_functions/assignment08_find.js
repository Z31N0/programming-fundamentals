/*
# What if it cannot be found?

Write a simple function to find the index of an element (first argument)
in an array (second argument) (or a char in a string) .
For once, you can do some copy-pasting in your solution because we want
this function four times.

The goal of this exercise is to learn and read unit tests and figure out
what the expected outcome of a function should be. Each version has its
value, depending on the language one is preferred over the other.

*/
function findIndexV1 (character, word){
  for (let i = 0; i < word.length; i++){
    if (word[i] === character) {
      return i;
    }
  }
}

function findIndexV2 (character, word){
  if (findIndexV1(character, word) === undefined){
    return false;
  } else {
    return findIndexV1(character, word);
  }
}

function findIndexV3 (character, word){
  if (findIndexV1(character, word) === undefined){
    return NaN;
  } else {
    return findIndexV1(character, word);
  }
}

function findIndexV4 (character, word){
  if (findIndexV1(character, word) === undefined){
    return -1;
  } else {
    return findIndexV1(character, word);
  }
}

function findIndexV5 (character, word){
  if (findIndexV1(character, word) === undefined){
    return null;
  } else {
    return findIndexV1(character, word);
  }
}

export {
  findIndexV1,
  findIndexV2,
  findIndexV3,
  findIndexV4,
  findIndexV5
};
