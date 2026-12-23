const balance = new Number(100.05);
console.log(balance);

console.log(balance.toString());
console.log(balance);
console.log(balance.toFixed(3))
console.log(balance.toPrecision(4));

const number = 100000;
console.log(number.toLocaleString('en-IN'));


console.log(Math);
console.log(Math.abs(-3));
console.log(Math.round(7.19));
console.log(Math.ceil(4.1));
console.log(Math.floor(4.99));
console.log(Math.sqrt(4));
console.log(Math.min(4,3,5,6))

console.log(Math.floor((Math.random()*5)+1));  

Math.random() //returns the values b/w 0 and 1

const min = 10;
const max = 20;

console.log(Math.floor(Math.random()**(max-min+1))+min);  //=> gives the numbers b/w min and max
