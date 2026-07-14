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
function selectProperties(objList, propertyName) {
  const result = [];
  for (let i = 0; i < objList.length; i++) {
    if (objList[i][propertyName]) {

      result.push(objList[i][propertyName]);
    }
  }
  if (result.length === 0) {
    return objList;
  }
  return result;
}

function extremes(array){
  return ({min: min(array), max: max(array)});
}

function min(array) {
  let result = array[0];
  for (let i = 1; i < array.length; i++) {
    if (array[i] < result ) {
      result = array[i];
    }
  }
  if (isNaN(result)) {
    return NaN; 
  }
  return result;
}

function max(array) {
  let result = array[0];
  for (let i = 1; i < array.length; i++) {
    if (array[i] > result ) {
      result = array[i];
    }
  }
  if (isNaN(result)) {
    return NaN;
  }
  return result;
}

export {selectProperties, extremes, min, max};

