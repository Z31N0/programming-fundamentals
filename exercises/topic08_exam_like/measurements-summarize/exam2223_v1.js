/*
Schrijf de functies `take` en `drop` die beiden een array en een (geheel) getal verwachten als input.
`take` geeft de eerste `n` elementen uit die array terug,
`drop` geeft alles *behalve* die eerste `n` elementen uit die array terug.

Bekijk de testen om na te gaan wat je moet doen in de randgevallen.

Schrijf nu ook de functie `split` die een array opsplitst in gelijke deeltjes.
Doe dit door zo weinig mogelijk nieuwe code te schrijven.

 */

function take(arr, number) {
  if (number > arr.length) {
    number = arr.length;
  }
  const result = [];
  for (let i = 0; i < number; i++) {
    result.push(arr[i]);
  }
  return result;
}

function drop(arr, number) {
  if (number > arr.length) {
    number = arr.length;
  }
  const result = [];
  for (let i = number; i < arr.length; i++) {
    result.push(arr[i]);
  }
  return result;
}

function split(arr, dividor){
  const result = [];
  if (dividor === 0) {
    return result;
  }
  for (let i = 0; i < arr.length; ) {
    i = i + dividor;
    const newArray = take(arr, i);

    if (i > dividor) {
      const element = drop(newArray, i - dividor);
      result.push(element);
    } else if (i === dividor) {
      result.push(newArray);
    }
  }
  return result;
}

export {take, drop, split};

