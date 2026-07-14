/*
# Check Input

Ask the user for one line of input.
Now let the user know if the input was a number or not.


> 123
'yes'
> test
'no'

*/
import io from "../../utils/io-for-pf.js";
const input = parseInt(io.read("enter an input :"));
const integerchecker = Number.isInteger(input);
if (integerchecker === true){
  io.write("yes");
} else {
  io.write("no");
}