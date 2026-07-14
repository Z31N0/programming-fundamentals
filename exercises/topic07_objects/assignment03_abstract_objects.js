/*
Write the functions `zip` and `combine`.

`zip` turns an array of keys and an array of values into a new object.
This, of coarse, only works when both arrays contain an equal amount of
elements. If is not possible to create an object because the above rule
is not met, you can return nothing (undefined).

`combine` creates a new object out of two other objects.
The result should have one entry for each of the keys of both objects.
If both input objects have the same key and the same value, only one
entry is created. If both input dictionaries have the same key with a
different value, the value in the resulting dictionary is an array of both
values.
*/
function zip(keysArray,valuesArray){
  const result = {};
  if (keysArray.length === valuesArray.length) {
    for (let i = 0; i < keysArray.length; i++) {
      result[keysArray[i]] = valuesArray[i];
    }
  } else{
    return undefined;
  }
  return result;
}

function combine(obj1, obj2) {
  const result = {}; // Start with an empty object

  // Copy all properties from obj1 into result
  for (const key in obj1) {
    result[key] = obj1[key];
  }

  // Add or merge properties from obj2 into result
  for (const key in obj2) {
    if (key in result) {
      // If the key exists in both objects and the values are different
      if (result[key] !== obj2[key]) {
        // Combine values into an array
        if (typeof result[key] !== "object" || result[key] === null) {
          result[key] = [result[key]];
        }
        result[key].push(obj2[key]);
      }
    } else {
      // If the key doesn't exist in result, just add it
      result[key] = obj2[key];
    }
  }

  return result;
}



export {combine, zip};
