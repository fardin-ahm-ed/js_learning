let numbers = [2, 3, 4, 'Hello', 'World']; // "2 3 4 Hello World"
// console.log(typeof numbers, 'type of array');
console.log(Array.isArray(numbers)); // true
let a = 'hello';
console.log(Array.isArray(a)); // false

console.log(numbers.includes(5), 'is 5 exist');
console.log(numbers.includes(3), 'is 3 exist');

let strArr = numbers.join('-');
console.log('string array: ', strArr, typeof strArr);