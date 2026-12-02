// // Workshop 3 — Practice

// // PRACTICE 1 — Your first functions (7 min). Write each function, then call it in the console.
// // a) square(n) returns n * n                     square(4) → 16

// function square(n) {
//   return n * n;
// }

// console.log(square(2)); // 4
// console.log(square(4)); // 16

// // // b) isEven(n) returns true or false             isEven(7) → false
// function isEven(n) {
//   //   if (n % 2 === 0) {
//   //     return true;
//   //   } else {
//   //     return false;
//   //   }

//   return n % 2 === 0;
// }
// // // c) greet(name) returns "Hello, Ana!"          greet("Ana") → "Hello, Ana!"

// function greet(name) {
//   return "Hello, " + name + "!";
// }

// greet("Riste");

// // PRACTICE 2 — Repeated code → one function (5 min)
// // This code repeats the same calculation three times. Write addVat(price) that returns price * 1.18,
// // then use it three times. Show the three results in #prices.

// function addVat(price) {
//   return (price * 1.18).toFixed(2);
// }

// const phone = (300 * 1.18).toFixed(2);
// const headphones = (50 * 1.18).toFixed(2);
// const charger = (20 * 1.18).toFixed(2);

// console.log(phone, headphones, charger);
// console.log(addVat(300), addVat(50), addVat(20));

// // PRACTICE 3 — Template literals (5 min). Rewrite each line with backticks and ${ }.
// const city = "Ohrid";
// const temp = 15;
// const days = 3;
// console.log("Today in " + city + " it is " + temp + "°C.");
// console.log(`Today in ${city} it is ${temp}°C.`);

// console.log(`The forecast is for ${days} days.`);
// console.log(`Twice the temperature is ${temp * 2}°C.`);

// //

// // let score = 70;

// // if (score >= 50) {
// //   console.log("A");
// // } else if (score >= 70) {
// //   console.log("B");
// // }

// const city = "Skopje";
// const temp = 18;
// // old way
// console.log("In " + city + " it is " + temp + "°C");
// // template literal
// console.log(`In ${city} it is ${temp}°C`);
// console.log(`That is ${(temp * 9) / 5 + 32}°F`);

// // hoisting
// // excution
// myFunction();

// function myFunction() {
//   console.log("This is my Function");
// }

// myFunction();

// // myFunction2(); // Error

// const myFunction2 = function () {
//   console.log("This is my Function 2");
// };

// myFunction2();

// // myFucntion3(); // Error

// const myFucntion3 = () => {
//   console.log("This is my Function 3");
// };

// myFucntion3();

// const myGlobalVar = "Samardjiev";

// function myExampleFunction() {
//   let myVar = "Riste";
//   console.log(myVar); // Riste
//   console.log(myGlobalVar); // Samardjiev
// }

// myExampleFunction();

// console.log(myGlobalVar); // Samardjiev
// console.log(myVar); // Error

// let myVar = 1000;

// function myFnScoping() {
//   let myVar = 100;
//   if (true) {
//     let myVar = 10;
//     console.log(myVar); // 10
//   }
//   console.log(myVar); // 100
// }

// myFnScoping();

// console.log(myVar); // 1000

function greet(name) {
  return `Hello ${name}`;
}

greet("Riste");
greet("David");
greet("Dimitar");
