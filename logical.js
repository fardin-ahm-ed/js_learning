let age = 20;
let hasStudentId = true;

// if (age >= 18) {
//   if (hasStudentId === true) {
//     console.log('He is allowed...');
//   } else {
//     console.log('Not Allowed...');
//   }
// } else {
//   console.log('Not Allowed...');
// }

if (age >= 18 && hasStudentId === true) {
  console.log('He is allowed...');
} else {
  console.log('Not Allowed...');
}

let isWeekend = false;

let holiday = false;

if (isWeekend === true || holiday === true) {
  console.log('Today is full off...');
} else {
  console.log('no offday..');
}