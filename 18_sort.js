let numbers = [4, 3, 5, 2, 9, 6, 1];

let sortedArr = numbers.sort();
console.log(sortedArr,'ascynding order');

let decSort = numbers.sort((a,b) => b-a);
console.log(decSort,'deascynding order');
