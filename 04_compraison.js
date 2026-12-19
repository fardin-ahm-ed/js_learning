// >, <, >=, <=, ==, ===, !=, !==

let a = 6;
let b = 11;
let c = 15;
let d = 6;

console.log('a > b: ', a > b);
console.log('c > b: ', c > b);
console.log('a >= d: ', a >= d);
console.log('a <= d: ', a <= d);

console.log('a == c', a == c); // false
console.log('a == d', a == d); // true

console.log('a != c', a != c); // true
console.log('a != d', a != d); // false

let x = '7';
let y = 7;

console.log('type x: ', typeof x);
console.log('type y: ', typeof y);

// double equal check value 
console.log('x == y', x == y);
// it check value and type
console.log('x === y', x === y);

console.log('x != y', x != y);
console.log('x !== y', x !== y);