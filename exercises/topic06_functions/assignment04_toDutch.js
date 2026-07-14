/*
# To Dutch
Write the function`toDutch`, such that all tests succeed.

The key of this exercise is to start small: make your
function work for simple and small input.
E.G., make your `toDutch` function first for digits,
than for 2-digit numbers, etc.

We stop at 'biljard' because then JS looses precision.
(https://eslint.org/docs/latest/rules/no-loss-of-precision)

Just like in the previous exercises the key is to reuse existing functions.
On exams, you are expected to do these refactorings (extract and reuse code) even when you are not explicitly asked to do so.

*If the functionality you need already exists in
(a) JavaScript (library), try to implement it yourself.
The exercise here is to write code, not to borrow it.

If you need an integer division (which does not exist in JavaScript), however,
you can simulate it by doing a regular (decimal) division, and then "round the result to the floor" (naar beneden afronden).
This can be done in JavaScript using `Math.floor(x/y)`. There is no need to implement `Math.floor` yourself.

**HINT:** Take a look at `assignment04_toDutch_given_code.js`, it might contain some useful constants...

*/
import {SCALES, SMALL, TENS} from "./assignment04_toDutch_given_code.js";
import {substring} from "./assignment03_strings2.js";

function toDutchTens(tens) {
  return TENS[tens];
}

function dutchConcatenation(prefix, suffix) {
  const VOWEL_E = "e";
  if ( prefix[prefix.length - 1] === VOWEL_E && suffix[0] === VOWEL_E) {
    return prefix + "ë" + substring(suffix, 1, suffix.length);
  } else {
    return prefix + suffix;
  }
}

const PROEFONDERVINDELIJKVASTGESTELDEGRANSWAARDEVOORHETTOEVOEGENVANEENEN = 13;

function toDutch(n) {
  if (n < 0) {
    return "min " + toDutch(-n);
  } else if (n < SMALL.length) {
    return SMALL[n];
  } else if (n < 100) {
    const unit = n % 10;
    const tens = Math.floor(n / 10);

    if (unit === 0) {
      return toDutchTens(tens);
    } else if (tens === 1) {
      return toDutch(unit) + toDutchTens(tens);
    } else {
      return dutchConcatenation(toDutch(unit), "en" + toDutchTens(tens));
    }
  } else if (n < 1000) {
    const hs = Math.floor(n / 100);
    const rest = n % 100;

    let prefix = "";
    if (hs === 1) {
      prefix = SCALES[2];
    } else {
      prefix = toDutch(hs) + SCALES[2];
    }

    let suffix = "";
    if (rest === 0) {
      suffix = "";
    } else if (rest < PROEFONDERVINDELIJKVASTGESTELDEGRANSWAARDEVOORHETTOEVOEGENVANEENEN && rest !== 10) {
      suffix = "en" + toDutch(rest);
    } else {
      suffix = toDutch(rest);
    }
    return prefix + suffix;

  } else {
    let res = toDutch(n % 1000);
    n = Math.floor(n / 1000);
    let scalesIdx = 3;
    while (n > 0) {
      const t = n % 1000;
      if (t > 0) {
        res = toDutch(n % 1000) + SCALES[scalesIdx] + res;
      }
      n = Math.floor(n / 1000);
      scalesIdx++;
    }
    return res;
  }
}


export { toDutch };
