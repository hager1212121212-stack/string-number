// i had to change the varible name in some case because it kept giving me an error

let x = "100.56456";
const n = Number(x);
console.log(isNaN(n));            // false
console.log(Math.round(n));       // 101
console.log(Number(n.toFixed(2)));// 100.56
// false  لي في ال string رجعلي => false
// round()  &  toFixed()  ??????? 

//---------------------------------------------------------------------------------------
let a = 100;
let b = 2_00.5;
let c = 1e2; 
let d = 2.4;

// Find Smallest Number In All Variables And Return Integer
console.log(Math.min(a,b,c,d));

// Use Variables a + d One Time To Get The Needed Output
console.log(Math.pow(a, Math.floor(d))); // 10000
console.log(a**Math.floor(d));
console.log(a *Math.floor(d)*50);
// Get Integer "2" From d Variable With 4 Methods
console.log(Math.floor(d));
console.log(Math.trunc(d));
console.log(Math.ceil(d)-1);
console.log(Math.round(d));
console.log(parseInt(d));


// Use Variables b + d To Get This Valus
console.log((-1 +Math.ceil(b+d)/3)  .toString()); // 66.67 => String
console.log(Math.floor(Math.ceil(b+d)/3)); // 67 => Number

//---------------------------------------------------------------------------------------

let f = "Bahaa Tarek Shaheen";

// Include This Method In Your Solution [slice, charAt]
console.log(f.slice(5, 11)); // Tarek

//---------------------------------------------------------------------------------------

// 8 H
console.log("H".repeat(8)); // HHHHHHHH

let y = 4.2;

console.log(Math.pow(Math.trunc(y), Math.ceil(y))); // 1024 