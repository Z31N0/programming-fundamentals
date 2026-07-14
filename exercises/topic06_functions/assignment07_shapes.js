/*
Write the functions
`line`,
`rectangle`, and
`square` such that all tests succeed.

*If the functionality you need already exists in
(a) JavaScript (library), try to implement it yourself.
The exercise here is to write code, not to borrow it.*

The focus in this exercise is to work with default parameters.
All functions expect the `size` as first parameters (1 or 2).
These are compulsive.

After the size you can decide to create a filled shape or an *hollow shape*.
The default is filled.
        ****             ****
        ****             *  *
Filled: ****     Hollow: ****

Then, you can optionally supply how far from the left margin the drawing
should be placed (indentation).
By default, the drawing should be placed as close to the margin as possible.

Finally, it should be possible to change the default drawing char
from '*' to anything else.

*/
function line(length, filled = true, padding = 0, pattern = "*") {
  if (length <= 0) {
    return "";
  }

  let result = "";
  let padStr = "";

  // Create the padding string
  for (let p = 0; p < padding; p++) {
    padStr += " ";
  }

  if (filled) {
    // Filled: Append the pattern exactly 'length' times
    for (let i = 0; i < length; i++) {
      result += pattern;
    }
  } else {
    // Unfilled: Add pattern at index 0 and last index, with ONE space between
    for (let i = 0; i < length; i++) {
      if (i === 0 || i === length - 1) {
        result += pattern; // Append the pattern
      } else {
        // Add exactly one space between patterns
        result += " ";
      }
    }
  }

  return padStr + result;
}

function rectangle(width, height, filled = true, indent = 0, pattern = "*") {
  let paddingStr = "";
  let result = "";

  for (let i = 0; i < indent; i++) {
    paddingStr += " ";
  }

  const topAndBottom = paddingStr + line(width, true, 0, pattern);
  const notFilledLine = paddingStr + line(width, false, 0, pattern);

  if (filled) {
    for (let i = 0; i < height; i++) {
      result += topAndBottom + "\n";
    }
  } else {
    result += topAndBottom + "\n";
    for (let i = 2; i < height; i++) {
      result += notFilledLine + "\n";
    }
    result += topAndBottom + "\n";
  }
  return result;
}

function square(size, filled = true, padding = 0, pattern = "*"){
  let paddingStr = "";
  let result = "";

  for (let i = 0; i < padding; i++) {
    paddingStr += " ";
  }

  const border = paddingStr + line(size, true, 0, pattern);
  const borderNotFilled = paddingStr + line(size, false, 0, pattern);

  if (filled){
    for (let i = 0; i < size; i++) {
      result += border + "\n";
    }
  } else {
    result += border + "\n";
    for (let i = 2; i < size; i++) {
      result += borderNotFilled + "\n";
    }
    result += border + "\n";
  }
  return result;
}

export {
  line,
  rectangle,
  square
};
