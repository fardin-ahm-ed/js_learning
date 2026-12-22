// Push,pop,shift,unshift

let number =[2,3,4,5,6,7,8];
number.push(10);
console.log(number);

number.pop();
console.log(number,'after pop 10');
number.pop();
console.log(number,'after pop 8');

number.unshift(40);
number.unshift(50);
console.log(number,'after unshift 40 and 50');
number.shift();
number.shift();
console.log(number,'after shift');