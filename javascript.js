let x = 123;
console.log(x.toString());



let y = 12345;
console.log(y.toExponential(2));

let a = 5.6789;
console.log(a.toFixed(3));

let b = 3.14159;
console.log(b.toPrecision(4));

let c = 10;
console.log(c.valueOf());


console.log(Number.isFinite(10));


console.log(Number.isInteger(10.5));
console.log(Number.isInteger(198));

console.log(Number.isNaN("Hello"));
console.log(Number.isNaN(NaN));

console.log(Number.isSafeInteger(9007));

console.log(Number.parseFloat("3.14"));

console.log(Number.parseInt("42px"));