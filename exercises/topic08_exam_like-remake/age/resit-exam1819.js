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

function findByName (arr, aName){
  for (let i = 0; i < arr.length; i++){
    if (arr[i].name === aName){
      return arr[i];
    }
  }
  return null;
}

function getAge(arr, aName) {
  for (let i = 0; i < arr.length; i++){
    if (arr[i].name === aName){
      return arr[i].age;
    }
  }
}

function getOldest(people){
  let Oldest = [people[0]];
  for (let i = 1; i < people.length; i++){
    if (people[i].age > Oldest[0].age){
      Oldest = [people[i]];
    } else if (people[i].age === Oldest[0].age){
      Oldest.push(people[i]);
    }
  }
  return Oldest;
}

export {findByName, getAge, getOldest};
