/*
# Symptoms (exam 2020-2021)
This whole assignment is about logbooks of patients, in which
one can see whether the patient showed symptoms on any give date.

`{"date": "2021/12/31", "symptoms": false}` implies that the patient
did not show any symptoms on the thirty-first of December.

`{"date": "2021/12/31", "symptoms": true}` implies that the patient
did show symptoms on the thirty-first of December.

One such piece of information is what we call an entry
(pl.: entries) in this assignment.

You can assume that the entries in these logbooks are **always sorted
by date** and that the log books are complete. Here, complete means
that you will find one entry for every day between the start date
and the and date. In other words, the dates in these entries do not
show any holes or jumps.

Using such a logbook with the history of symptoms, we can partition
the entries in three periods: incubation, sickness, and recovered.
If you do not understand, we can show you an example table that
visualizes this exactly.

===

## Find Indexes
Write (two) functions `indexOfFirstSymptomaticDay(logbook)` and
`indexOfLastSymptomaticDay(logbook)`
which look for the **index** on which the first symptom ever presented
itself and the **index** in which the last symptom
ever presented itself, respectively.

Make use of the tests to figure out how your functions should behave in
edge cases.

## Find Dates
Now, also write the two functions `firstSymptomaticDay(logbook)` and
`lastSymptomaticDay(logbook)` which return dates instead of indexes.
*Write as little new code as possible (for these last two functions).*

*/
function lastSymptomaticDay(arr){
  const idx = indexOfLastSymptomaticDay(arr);
  return returnIfFound(arr, idx);
}

function returnIfFound(arr, idx) {
  if (!isNaN(idx)){
    return arr[idx].date;
  }
}

function firstSymptomaticDay(arr){
  const idx = indexOfFirstSymptomaticDay(arr);
  return returnIfFound(arr, idx);
}


function indexOfLastSymptomaticDay(arr) {
  for (let i = arr.length - 1 ; i >= 0; i--) {
    if( arr[i].symptoms) {
      return i;
    }
  }
  return NaN;
}

function indexOfFirstSymptomaticDay(arr) {
  for (let i = 0; i < arr.length; i++) {
    if( arr[i].symptoms) {
      return i;
    }
  }
  return NaN;
}


export {
  indexOfFirstSymptomaticDay,
  indexOfLastSymptomaticDay,
  firstSymptomaticDay,
  lastSymptomaticDay
};
