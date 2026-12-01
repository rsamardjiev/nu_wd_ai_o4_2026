// Simple calculator — Workshop 3 starter
const inputA = document.getElementById("a");
const inputB = document.getElementById("b");
const result = document.getElementById("result");

function add(x, y) {
  return x + y;
}

// TODO 1: write subtract(x, y), multiply(x, y) and divide(x, y).
//         divide should return "Cannot divide by zero" when y is 0.

document.getElementById("addButton").addEventListener("click", function () {
  result.innerText = add(Number(inputA.value), Number(inputB.value));
});

// TODO 2: connect the −, × and ÷ buttons in the same way.
