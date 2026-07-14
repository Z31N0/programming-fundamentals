/*
Implement the functions
`extreme`,
`shiftToPositive`,
`shiftToPositiveInPlace`,
`sort`, and
`sortCopy` such that all tests succeed.

`extreme` searches the smallest or largest element in an array.
The second (optional) argument decides whether to pick the smallest (default).

`shiftToPositive` creates an array with the same elements as the input
array, but ensures that all elements are positive by shifting them all with
the smallest possible number (if needed).

`shiftToPositiveInPlace` does the exact same thing, but  *in place* , this means that the
original array is updated.

Take a look at the tests to see how we verify both functions.


`sort`, and `sort_copy` both take an array with numbers as input and returns an array
with the same numbers from low to high (sorted). The difference is that
`sort` is *in-place*, i.e., the original array is updated and that `sortCopy`
creates a new array.

**Hint:** Take a look at this algorithm and try to translate the English
text into JavaScript code. The algorithm is not part of this courses material.
https://en.wikipedia.org/wiki/Insertion_sort

If the functionality you need already exists in
(a) JavaScript (library), try to implement it yourself.
The exercise here is to write code, not to borrow it.
*/
function extreme(array, negativeExtreme = true) {
  let result = array[0];
  for (let i = 1; i < array.length; i++) {
    if ((negativeExtreme && array[i] < result) || (!negativeExtreme && array[i] > result)) {
      result = array[i];
    }
  }
  return result;

  /*function extreme (array, negativeExtreme = true) {
    let result = array[0];
    for (let i = 1; i < array.length; i++) {
      if (negativeExtreme) {
        if (array[i] < result) {
          result = array[i];
        }
      } else {
        if (array[i] > result) {
          result = array[i];
        }
      }
    }
    return result;
  } */
}

function shiftToPositive(array) {
  const minValue = Math.min(...array); // Use spread syntax to find min
  if (minValue >= 0) {
    return [...array]; // Return a COPY of the array using spread syntax
  }
  const shiftAmount = Math.abs(minValue);
  const newArray = []; // Create a new array to avoid mutating input
  for (let i = 0; i < array.length; i++) {
    newArray.push(array[i] + shiftAmount);
  }
  return newArray;
}

function shiftToPositiveInPlace(array) {
  const minValue = Math.min(...array);
  if (minValue >= 0) {
    return [...array];
  }
  const shiftAmount = Math.abs(minValue);
  for (let i = 0; i < array.length; i++) {
    array[i] += shiftAmount;
  }
  return array;
}

function sort(array) {
  const n = array.length; // Get the length of the input array

  // Outer loop: Iterates from 0 to n-2 (second to last element)
  for (let i = 0; i < n - 1; i++) {
    // Inner loop: Iterates from 0 to n-i-2
    for (let j = 0; j < n - i - 1; j++) {
      // Compare adjacent elements
      if (array[j] > array[j + 1]) {
        // Swap elements using destructuring
        [array[j], array[j + 1]] = [array[j + 1], array[j]];

        // Equivalent swapping using a temporary variable (older method)
        // const temp = array[j];
        // array[j] = array[j + 1];
        // array[j + 1] = temp;
      }
    }
  }
  return array; // Return the sorted array
}

function sortCopy(array){
  const copiedArray = [...array];
  return sort(copiedArray);
}

export {
  extreme,
  shiftToPositive,
  shiftToPositiveInPlace,
  sort,
  sortCopy
};


