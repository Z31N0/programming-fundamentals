/*
# Reverse sequence
Write a program that asks for 100 numerical inputs and
outputs them in reverse order.
*/
import io from "../../utils/io-for-pf.js";
const numbers = [];

for (let i = 0; i < 100; i++) {
  const input = parseInt(io.read("Enter a number:"));
  numbers.push(input);
}

for (let i = numbers.length; i > 0; i--) {
  io.write(numbers[i - 1]);
}
