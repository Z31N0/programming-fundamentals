/*
# Isosceles 5
Write a program similar to "Isosceles 2".
This time triangle is centered and has its top on top.
Watch out, not all triangles have a top with 1 star. Some have two stars.

**NOTE:** The goal of these exercises is to practice the use and implementation of iteration
(using `while` and/or `for`). Avoid the use of built-in (string) functions such as `repeat` (or others)
as they defeat the purpose of the exercise.

## Example
    > -3
    > 0
    > 5
      *
     ***
    *****

    > -3
    > 0
    > 4
     **
    ****
*/
import io from "../../utils/io-for-pf.js";

let height = parseInt(io.read("height: "));
while (height <= 0) {
  height = parseInt(io.read("height: "));
}

for (let i = height % 2 === 0 ? 2 : 1; i <= height; i += 2) {
  let output = "";

  for (let j = 0; j < (height - i) / 2; j++) {
    output += " ";
  }

  for (let k = 0; k < i; k++) {
    output += "*";
  }

  io.write(output);
}
