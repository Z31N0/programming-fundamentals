/*
# Sum
Write a program that expects two numeric inputs from the user.
The program prints the sum (result of a addition) on screen.
*/
import io from "../../utils/io-for-pf.js";
const num1 = parseInt(io.read("num1:"));
const num2 = parseInt(io.read("num2:"));
const calc = num1 + num2;
io.write(calc);