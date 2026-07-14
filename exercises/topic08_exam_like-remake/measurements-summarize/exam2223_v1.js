/*
Schrijf de functies `take` en `drop` die beiden een array en een (geheel) getal verwachten als input.
`take` geeft de eerste `n` elementen uit die array terug,
`drop` geeft alles *behalve* die eerste `n` elementen uit die array terug.

Bekijk de testen om na te gaan wat je moet doen in de randgevallen.

Schrijf nu ook de functie `split` die een array opsplitst in gelijke deeltjes.
Doe dit door zo weinig mogelijk nieuwe code te schrijven.

 */

function take(arr, number){
  const result = [];
  if (number > arr.length){
    number = arr.length;
  }
  for (let i = 0; i < number; i++) {
    result.push(arr[i]);
  }
  return result;
}

function drop(arr, number) {
  const result = [];
  for (let i = number ; i < arr.length; i++) {
    result.push(arr[i]);
  }
  return result;
}

function split(arr, dividor) {
  const result = [];
  let array = [...arr];
  if (dividor === 0) {
    return result;
  }
  for (let i = 0; i < arr.length; i += dividor) {
    const snippet = take(array, dividor);
    result.push(snippet);
    array = drop(array, dividor);
  }
  return result;
}


export {take, drop, split};

