/*
Schrijf een functie die van een array van gelijkaardige objecten een
nieuwe array maakt, met daarin enkel de waardes van één bepaalde *property*.
(in de testen zie je een voorbeeld met een array van personen die met deze functie omgevormd wordt
naar een array van leeftijden.
 */

/*
Schrijf een functie die voor een array van getallen (geheel of decimaal) zowel het kleinste als het grootste getal berekent.
Schrijf nu ook  de functies `min` en `max` door zo weinig mogelijk nieuwe code te schrijven.
 */
function max(n) {
  if (n.length === 0) return NaN;

  let biggest = n[0];
  for (let i = 1; i < n.length; i++) {
    if (n[i] > biggest) {
      biggest = n[i];
    }
  }
  return biggest;
}

function min(n) {
  if (n.length === 0) return NaN;

  let samllest = n[0];
  for (let i = 1; i < n.length; i++) {
    if (n[i] < samllest) {
      samllest = n[i];
    }
  }
  return samllest;
}

function extremes(array) {
  const result = {};
  if (array.length === 0) {
    result.min = NaN; result.max = NaN;
    return result;
  }
  result.min = min(array);
  result.max = max(array);
  return result;
}

function selectProperties(objList, propertyName) {
  const result = [];
  for (let i = 0; i < objList.length; i++) {
    const selectedProperty = objList[i][propertyName];
    result.push(selectedProperty);
  }
  return result;
}

export {selectProperties, extremes, min, max};

