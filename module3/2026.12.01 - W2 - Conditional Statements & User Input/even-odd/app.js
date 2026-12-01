// Even or Odd — Workshop 2 (guided)
const input = document.getElementById("numberInput");
const result = document.getElementById("result");

document.getElementById("checkButton").addEventListener("click", function () {
  if (input.value === "") {
    result.innerText = "Please type a number.";
  } else if (Number(input.value) % 2 === 0) {
    result.innerText = input.value + " is even.";
  } else {
    result.innerText = input.value + " is odd.";
  }
});
