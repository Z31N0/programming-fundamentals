/*
# Open 3: Gegevens omzetten naar Howest-formaat
Een groep studenten heeft een semester in het buitenland gevolgd,
en de organisatie daar heeft hun resultaten bijgehouden in een ander formaat.
Als deel van het administratieve proces moet jij de gegevens omzetten naar het standaardformaat van Howest,
zodat deze correct kunnen worden verwerkt.

De organisatie heeft de gegevens aangeleverd als een dataset waarin elke student wordt weergegeven als een array:
["Alice", "1234-70", "08:30:34", "10:10:11", "C"]

De naam van de student;
Het studentnummer in het formaat "XXXX-CC" (bijvoorbeeld "1234-70");
De tijd waarop de student aan een opdracht begon en eindigde (start- en eindtijd in het formaat "hh:mm:ss"); en
Een score in de vorm van een letter (bijvoorbeeld "A", "B", of "C").

Jouw taak is om deze gegevens om te zetten naar een array van objecten in het standaard Howest-formaat:
{"name":"Alice","studentNumber":1234,"duration":{"h":1,"m":39,"s":37},"score":13}

De naam van de student;
Het studentnummer (integer);
Gespendeerde tijd aan de opdracht als tijdsobject; en
Een score getal tussen 0-20.

Extra info:
Een studentnummer "XXXX-CC" is geldig als het controlegetal CC gelijk is aan de rest na deling door 97 van XXXX.
Studenten met een ongeldig studentnummer worden niet opgenomen in de uitvoer.

De score in lettervorm kan worden omgezet door middel van de gegeven conversie tabel (conversionTable).
 */

const conversionTable = { // given, and used in the tests
    "A+": 20,
    "A": 19,
    "A-": 18,
    "B+": 17,
    "B": 16,
    "B-": 15,
    "C+": 14,
    "C": 13,
    "C-": 12,
    "D+": 11,
    "D": 10,
    "D-": 9,
    "E+": 8,
    "E": 7,
    "E-": 6,
    "F+": 5,
    "F": 4,
    "F-": 3
};
["Alice", "1234-70", "08:30:34", "10:10:11", "C"]
{"name":"Alice","studentNumber":1234,"duration":{"h":1,"m":39,"s":37},"score":13}

import {difference} from "./open2.js";

function convertTableData (array){
    const result = {}
    let first4digits = "";
    for (let i  = 0; i < 4; i++){
        first4digits += array[1][i];
    }

    //functie moet afgewerkt worden maar tijd is op.
    result.name = array[0]
    result.studentNumber = array[1]
    result.duration = difference(parseTime(array[2]), parseTime(array[3]));
    result.score = conversionTable[array[4]];


}



export {convertTableData}
