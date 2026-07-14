/*
# Check Sign
Read one integer (int).
The program prints a `+` when the number is positive or zero.
The program prints a `-` when the number is negative.
*/
import io from "../../utils/io-for-pf.js";
const Number = parseInt(io.read("write here a number :"));
if (Number < 0){
  io.write("-");
} else {
  io.write("+");
}