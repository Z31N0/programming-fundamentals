/*
# Isosceles 4
Write a program similar to "Isosceles 1".
This time triangle is right aligned and has its top on top.

**NOTE:** The goal of these exercises is to practice the use and implementation of iteration
(using `while` and/or `for`). Avoid the use of built-in (string) functions such as `repeat` (or others)
as they defeat the purpose of the exercise.

## Example
    > -3
    > 0
    > 5
        *
       **
      ***
     ****
    *****
*/
import io from "../../utils/io-for-pf.js";
let height = parseInt(io.read("height: "));
while (height <= 0){
  height = parseInt(io.read("height: "));
}
for (let i = 1; i <= height; i++) {
  let output = "";
  for (let j = 0; j < (height - i); j++) {
    output += " ";
  }

  for (let k = 0; k < i; k++) {
    output += "*";
  }

  io.write(output);
}

