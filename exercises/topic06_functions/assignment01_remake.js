/*
# Rework your old exercises
Write the functions `gcd` (the greatest common divisor),
`swapDigits`,
`factorial`,
`variation`,
`avg` (average), and
`largestPrime`.

All these functions should be written such that the tests succeed.
Take a look at your previous programs for the algorithms.
The focus of this exercise, is to decide which parameters to use
and what your function should return.

When working on `variation` keep performance in mind! When the
tests for both `factorial` and `variation` succeed, take a
look at both functions: can you see that they share a big part
of code? Try to extract a function that I would call
`productRange` and use it in both `factorial` and `variation`.
Your tests should still succeed:
 this means your code still works. Changing a program
 (to improve its quality) without changing its solutions or
 outcomes is called *refactoring*.

 On exams, you are expected to do these refactorings (extract and reuse code)
 even when you are not explicitly asked to do so.
*/
function gcd(number1, number2) {
  while (number2 !== 0) {
    const temp = number2;
    number2 = number1 % number2;
    number1 = temp;
  }
  return Math.abs(number1);
}

function swapDigits(number) {
  const isNegative = number < 0;
  let absoluteNumber = Math.abs(number);
  let reversedNumber = 0;

  while (absoluteNumber > 0) {
    const lastDigit = absoluteNumber % 10;
    reversedNumber = reversedNumber * 10 + lastDigit;
    absoluteNumber = Math.floor(absoluteNumber / 10);
  }

  if (isNegative) {
    reversedNumber = -reversedNumber;
  }

  return reversedNumber;
}

function factorial(number) {
  let fac = 1;
  if (number < 0) {
    return NaN;
  } else if (number === 0 || number === 1) {
    return 1;
  } else {
    for (let i = 2; i <= number; i++) {
      fac *= i;
    }
    return fac;
  }
}

function variation(number1, number2) {
  if (number2 < 0 || number1 < 0) {
    return NaN;
  } else if (number2 < number1){
    return 0;
  } else {
    let Kn = 1;
    for (let i = 0; i < number1; i++) {
      Kn *= (number2 - i);

    }
    return Kn;
  }
}

function avg(numbers) {
  if (numbers.constructor !== Array || numbers.length === 0) {
    return NaN;
  }
  let sum = 0;
  for (const number of numbers) {
    sum += number;
  }
  return sum / numbers.length;
}

function largestPrime(number) {
  if (number < 2) {
    return NaN;
  }

  const array = new Array(number + 1).fill(true);
  const upperLimit = Math.sqrt(number);
  const primes = [];

  for (let i = 2; i <= upperLimit; i++) {
    if (array[i]) {
      for (let j = i * i; j <= number; j += i) {
        array[j] = false;
      }
    }
  }

  for (let i = 2; i <= number; i++) {
    if (array[i]) {
      primes.push(i);
    }
  }
  return primes[primes.length - 1];
}

export { gcd, swapDigits, factorial, variation, avg, largestPrime };
