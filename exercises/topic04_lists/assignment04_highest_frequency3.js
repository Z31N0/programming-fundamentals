import io from "../../utils/io-for-pf.js";


let EnterNumber = parseInt(io.read("Enter a number between 0-99: "));
const NumbersArray = [];
const frequency = {};


while (EnterNumber >= 0 && EnterNumber <= 99) {
  NumbersArray.push(EnterNumber);
  EnterNumber = parseInt(io.read("Enter another number between 0-99: "));
}


if (NumbersArray.length === 0) {
  io.write(-1);
} else {

  for (let i = 0; i < NumbersArray.length; i++) {
    const IndexedNum = NumbersArray[i];
    if (frequency[IndexedNum]) {
      frequency[IndexedNum]++;
    } else {
      frequency[IndexedNum] = 1;
    }
  }

  let highestFrequency = -1;
  let highestFrequencyNum = [];

  for (const number in frequency) {
    const intNumber = parseInt(number);
    if (frequency[number] > highestFrequency) {
      highestFrequency = frequency[number];
      highestFrequencyNum = [intNumber];
    } else if (frequency[number] === highestFrequency) {
      highestFrequencyNum.push(intNumber);
    }
  }

  if (highestFrequencyNum.length === 0) {
    io.write(-1);
  } else {

    for (let i = 0; i < highestFrequencyNum.length; i++) {
      for (let j = i + 1; j < highestFrequencyNum.length; j++) {
        if (highestFrequencyNum[i] > highestFrequencyNum[j]) {
          const temp = highestFrequencyNum[i];
          highestFrequencyNum[i] = highestFrequencyNum[j];
          highestFrequencyNum[j] = temp;
        }
      }
    }

    for (let i = 0; i < highestFrequencyNum.length; i++) {
      io.write(highestFrequencyNum[i]);
    }
  }
}
