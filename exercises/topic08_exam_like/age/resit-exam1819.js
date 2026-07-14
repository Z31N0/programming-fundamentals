/*
Given is an array of friends, which we represent in JavaScript as
an object with a `name`- and an `age`-property.
We know that these arrays are always sorted by name (alphabetically),
the ages are random.

Write the following three functions a **efficient** as possible:
`findByName(arr, aName)`,
`getAge(arr, aName)`, and
`getOldest(arr)`.

`findByName(arr, aName)` tries to find **a friend** (a `person`)
 with the given name in the array.
Give an appropriate answer when no such friend exists in the array.
Note that the array is sorted by name.

`getAge(arr, aName)` tries to find **the age** of the friend
with the given name in an array.
Give an appropriate answer when no such friend exists in the array (
Note that the array is sorted by name.)


`getOldest(arr)` searches for the oldest **friend** in an array.
It is possible that more than one such friend exists,
hence you should return the **all**.
Make sure they are (still) ordered alphabetically.

 */
function findByName(arr, aName){
  let answer = null;
  for (let i = 0; i < arr.length; i++){
    if (aName === arr[i].name){
      answer = arr[i];
    }
  }
  return answer;
}

function getAge(arr, aName){
  const friend = findByName(arr, aName);
  if (friend === null) {
    return undefined;
  }
  return friend.age;
}

// function getOldest(arr) {
//   const oldestList = [];
//   let oldest = arr[0];
//
//   find the oldest person
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i].age > oldest.age) {
//       oldest = arr[i];
//     }
//     if (arr[i].age === oldest.age) {
//       oldestList.push(arr[i]);
//     }
//   }
//
//
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i].age === oldest.age) {
//       oldestList.push(arr[i]);
//     }
//   }
//   return oldestList;
//
//
// }
function getOldest(arr) {
  const oldestList = [];
  let oldestAge = 0;

  // find the oldest people
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].age > oldestAge) {
      oldestAge = arr[i].age;
      oldestList.length = 0; // Clear the list cus we found a new oldest age
      oldestList.push(arr[i]);

    } else if (arr[i].age === oldestAge) {
      oldestList.push(arr[i]);
    }
  }

  return oldestList;
}

export {findByName, getAge, getOldest};
