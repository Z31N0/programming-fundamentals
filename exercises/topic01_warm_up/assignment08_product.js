/*
# Product
Write a program that expects two numeric inputs from the user.
The program prints the product (result of a multiplication) on screen.
*/
import io from "../../utils/io-for-pf.js";
const num1 = io.read("num1:");
const num2 = io.read("num2:");
const calc = num1 * num2;
io.write(calc);