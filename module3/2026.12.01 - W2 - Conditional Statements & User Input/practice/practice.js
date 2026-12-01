// Workshop 2 — Practice

{
  // PRACTICE 1 — Predict the branch (5 min).
  // Write your prediction in a comment, THEN run it.
  const a = 15;
  if (a > 10) {
    console.log("A");
  } else {
    console.log("B");
  } // prediction: A

  if (a >= 15) {
    console.log("C");
  } else if (a > 10) {
    console.log("D");
  } // prediction: C

  if (a < 0) {
    console.log("E");
  } else if (a < 15) {
    console.log("F");
  } else {
    console.log("G");
  } // prediction: G

  if (a === "15") {
    console.log("H");
  } else {
    console.log("I");
  } // prediction: I

  if (a % 2 === 0) {
    console.log("even");
  } else {
    console.log("odd");
  } // prediction: odd

  // AND — both must be true
  // (true) && (true) → true
  // true && false → false
  // false && true → false
  // false && false → false

  // OR
  // true || true → true
  // true || false → true
  // false || true → true
  // false || false → false

  // PRACTICE 2 — && and || (5 min)
  const age = 39;
  const isWeekend = false;
  const isSunny = true;
  // a) Discount ticket if age is under 12 OR over 65 → log "Discount" or "Full price"
  if (age < 12 || age > 65) {
    console.log("Discount");
  } else {
    console.log("Full price");
  }
  // b) Go to the park if it is the weekend AND sunny → log "Park!" or "Stay home"
  if (isWeekend && isSunny) {
    console.log("Park");
  } else {
    console.log("Stay Home");
  }
  // c) Change the values above and run again. Does it still work?
}

// PRACTICE 3 — Age checker (10 min)
// When #ageButton is clicked, read #ageInput and show in #ageResult:
//   empty → "Please type your age."
//   below 13 → "Child"   13 to 19 → "Teenager"   20 and over → "Adult"
// Check the boundaries 12, 13, 19 and 20.

const ageInput = document.getElementById("ageInput");
const ageButton = document.getElementById("ageButton");
const ageResult = document.getElementById("ageResult");

ageButton.addEventListener("click", function () {
  let ageValue = ageInput.value;

  if (ageValue === "") {
    ageResult.textContent = "Please type your age.";
  } else {
    ageValue = Number(ageValue); // convert text to number
    if (ageValue < 13) {
      ageResult.textContent = "Child";
    } else if (ageValue >= 13 && ageValue <= 19) {
      ageResult.textContent = "Teenager";
    } else {
      ageResult.textContent = "Adult";
    }
  }
});

const inputNumber = document.getElementById("inputNumber");
const checkBtn = document.getElementById("check");
const result = document.getElementById("result");

checkBtn.addEventListener("click", function () {
  if (inputNumber.value === "") {
    result.textContent = "Enter number please.";
  } else {
    // const value = inputNumber.valueAsNumber;
    const value = Number(inputNumber.value);
    if (value % 2 === 0) {
      result.textContent = "Even";
    } else {
      result.textContent = "Odd";
    }
  }
});
