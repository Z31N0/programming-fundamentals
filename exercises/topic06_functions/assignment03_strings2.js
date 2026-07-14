/*
Write the functions
`reverse`,
`isPalindrome`,
`substringOfLength`,
`find`,
`findAll`,
 `replace`, and
 `decompose`
 such that all tests succeed.

The key of this exercise is to start small: make your
function work for simple and small inputs. Just like in
the previous exercise the key is to reuse existing functions.

*If the functionality you need already exists in
(a) JavaScript (library), try to implement it yourself.
The exercise here is to write code, not to borrow it.*
*/
function reverse(txt){
  let res = "";
  for (let i = txt.length - 1; i >= 0; i--){
    res += txt[i];
  }
  return res;
}

function isPalindrome(txt){
  if (txt === reverse(txt))
    return true;
}

function substringOfLength(txt, si, n) {
  // Handle negative start index
  if (si < 0) {
    si = Math.max(0, txt.length + si);
  }

  // Handle negative length
  if (n < 0) {
    n = Math.abs(n);
    si = si - n;
    if (si < 0) {
      n += si; // Reduce length if start goes out of bounds
      si = 0;
    }
  }

  // If starting index is out of bounds, return an empty string
  if (si >= txt.length) {
    return "";
  }

  // Calculate the endpoint and use the existing substring function
  const end = Math.min(si + n, txt.length);
  return substring(txt, si, end);
}

function substring(txt, lo, hi) {
  let res = "";
  for (let i = lo; i < hi; i++) {
    res += txt[i];
  }
  return res;
}

function find(needle, haystack, start = 0) {
  for (let i = start; i < haystack.length - needle.length + 1  ; i++) {
    if (substring(haystack, i, i + needle.length) === needle) {
      return i;
    }
  }
  return -1;
}

function findAll(needle, haystack, overlap = true) {
  const found = [];
  let next = find(needle, haystack, 0);
  while (next >= 0) {
    found.push(next);
    next = find(needle, haystack, next + (overlap ? 1 : needle.length));
  }
  return found;
}

function replace(needle, replacement, haystack) {
  let result = "";
  let currentIndex = 0;

  while (currentIndex < haystack.length) {
    if (substring(haystack, currentIndex, currentIndex + needle.length) === needle) {
      result += replacement;
      currentIndex += needle.length;
    } else {
      result += haystack[currentIndex];
      currentIndex++;
    }
  }
  return result;
}

function decompose(number) {
  const digits = [];
  while (number > 0) {
    digits.push(number % 10); // last digit
    number = Math.floor(number / 10); // Remove the last digit
  }
  return digits;
}


export {
  reverse,
  substring,
  isPalindrome,
  substringOfLength,
  find,
  findAll,
  replace,
  decompose
};
