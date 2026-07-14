/*
# Open 2: It is Time

Implementeer de volgende functies om "tijdobjecten" te maken:
TIP: focus eerst op het happy-path. Hou de randgevallen (in de testen) voor als je tijd over hebt.

`createTime`: Maak een tijdobject aan op basis van de uren, minuten en seconden. Controleer de invoer op geldigheid.
`parseTime`: Converteer een stuk tekst naar een tijdobject. Het formaat van de tekst moet hh:mm:ss of hh:mm zijn.
`fromSeconds`: Zet een aantal seconden om naar uren, minuten en seconden. TIP: Om 123 om te zetten in 1, 2 en 3
gebruikten we modulo-rekenen en gehele delingen (met 10 en 100). Uren-minuten-en-seconden zijn niet 10-delig maar 60-delig.

Implementeer ook de volgende functies:
`toSeconds`: Zet een tijdobject om naar totaal aantal seconden (zie eerdere tip).
`difference`: Bereken het tijdsverschil tussen twee tijdobjecten.

 */

function createTime(hours,minutes,seconds){
  if (!(seconds >= 0 && seconds < 60) || !(minutes >= 0 && minutes < 60) || !(hours >= 0 && hours < 12)){
    return null;
  }
  return {
    h: hours,
    m: minutes,
    s: seconds
  };
}

const parseTime = null; // functie split moet afgewerkt worden om het hier te implementeren

function toSeconds(obj){
  const hours = (obj.h * 60) * 60;
  const minutes = (obj.m * 60);
  return obj.s + minutes + hours;
}

function fromSeconds(sec){
  const time = {h: 0,m: 0, s: 0};
  const seconds = sec % 60;
  const minutes = (sec - seconds)  / 60 % 60;
  const hours = Math.floor(((sec - seconds)  / 60) / 60 );
  time.s = seconds;
  time.m = minutes;
  time.h = hours;
  return time;
}
// moet ervoor zorgen dat wnr je kleine verschil hebt dat het minder dat het enkel de seconden toont
function difference (obj1, obj2){
  const hours1 = obj1.h;
  const minutes1 = obj1.m;
  const seconds1 = obj1.s;
  const hours2 = obj2.h;
  const minutes2 = obj2.m;
  const seconds2 = obj2.s;

  return {
    h: Math.abs(hours1 - hours2),
    m: Math.abs(minutes1 - minutes2),
    s: Math.abs(seconds1 - seconds2),
  };
}

export {createTime, parseTime, toSeconds, fromSeconds, difference};
