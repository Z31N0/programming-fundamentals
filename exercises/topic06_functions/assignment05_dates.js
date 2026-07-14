/*
Implements the functions
`isLeapYear`,
`numberOfDaysInMonth`,
`numberOfDaysInYear`,
`numberOfDay` (compute the number of days until this day in a given year), and
`dayDifference`
such that all tests succeed.

If the functionality you need already exists in
(a) JavaScript (library), try to implement it yourself.
The exercise here is to write code, not to borrow it.
*/
function isLeapYear(year) {
  return ((year % 4 === 0) && (year % 100 !== 0)) || (year % 400 === 0);
}

function numberOfDaysInYear(year) {
  if (isLeapYear(year)){
    return 366;
  } else {
    return 365;
  }
}

function numberOfDaysInMonth(year, month) {
  const longMonths = [1, 3, 5, 7, 8, 10, 12];
  let days = 30;

  if (month === 2) {
    if (isLeapYear(year)) {
      return 29;
    } else {
      return 28;
    }
  }

  for (let i = 0; i < longMonths.length; i++) {
    if (month === longMonths[i]) {
      days = 31;
      break;
    }
  }
  return days;
  /*
const longMonths = [1,3,5,7,8,10,12];
  let days = 30;
  if (isLeapYear(year) && month === 2) {
    return 29;
  } else if (!isLeapYear(year) && month === 2) {
    return 28;
  } else {
    for (let i = 0 ; i < longMonths.length; i++) {
      if (month === longMonths[i]) {
        days = 31;
      }
    }
  }
  return days;
}
 */
}

function numberOfDay (year, month, day) {
  let result = 0;
  for (let i = 1; i < month; i++) {
    result += numberOfDaysInMonth(year, i);
  }
  result += day;
  return result;
}

function dayDifference (Year1, Month1, Day1, Year2, Month2, Day2) {
  const difference = numberOfDay(Year2, Month2, Day2) - numberOfDay(Year1, Month1, Day1);
  if (Year1 < Year2) {
    let result = 0;
    const daysInYear1 = numberOfDaysInYear(Year1);
    result += daysInYear1 - numberOfDay(Year1, Month1, Day1);
    result += numberOfDay(Year2, Month2, Day2);

    // Add the days for the years in between
    for (let year = Year1 + 1; year < Year2; year++) {
      result += numberOfDaysInYear(year);
    }
    return result;
  } else if (Year1 > Year2) {
    // If Year1 > Year2, swap the arguments and negate the result
    return -dayDifference(Year2, Month2, Day2, Year1, Month1, Day1);
  }

  // If the years are the same, return the difference within the same year
  return difference;
}

export {isLeapYear, numberOfDaysInYear, numberOfDaysInMonth, numberOfDay, dayDifference};
