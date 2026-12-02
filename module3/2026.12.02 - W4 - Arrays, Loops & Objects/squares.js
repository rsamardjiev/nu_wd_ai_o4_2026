// Workshop 4 — worked example: square every number (run with: open the console, paste, Enter)
const numbers = [1, 2, 3, 4];
const squares = [];
for (let i = 0; i < numbers.length; i++) {
  squares.push(numbers[i] * numbers[i]);
}
console.log(squares); // [1, 4, 9, 16]

// The same with for...of
const squares2 = [];
for (const n of numbers) {
  squares2.push(n * n);
}
console.log(squares2); // [1, 4, 9, 16]
