/*
# Sieve of Eratosthenes
Write a program that expects a positive integer as input.
This input is the upper bound.
Then, the program prints all prime numbers below that upper bound.
If the upper bound is a prime number itself, it should also be printed in the list.

**Hint 1:** Look up "Sieve of Eratosthenes" and implement this algorithm.
**Hint 2:** Skip this exercise if you have other exercises left to make.

    > 14
    2
    3
    5
    7
    11
    13
*/
import io from "../../utils/io-for-pf.js";

let number = parseInt(io.read("Enter a number: "));
while (number < 0) {
  number = parseInt(io.read("Enter a positive number: "));
}

const array = new Array(number + 1).fill(true); // placeholder to create array true/false from 2 to n-1
const upperLimit = Math.sqrt(number);
const primes = []; // hold the primes we want to return

for (let i = 2; i <= upperLimit; i++) { // loop from 2 to sqrt of n
  if (array[i]) { // if that index is true
    for (let j = i * i; j <= number; j += i) { //j = 2*2(4) next iter 4+2, 6+2, 8+2
      array[j] = false; // set all the multiples to false
    }
  }
}

for (let i = 2; i <= number; i++) { // iterate from 2 to n-1
  if (array[i]) { // if true its prime
    primes.push(i); // push prime index
  }
}
//output from array, for loop
for (let i = 0; i < primes.length; i++) {
  io.write(primes[i]);
}