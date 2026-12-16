// Workshop 7 — Practice

// PRACTICE 1 — Validation (7 min)
// On submit: stop the page reloading, then check in this order and show ONE message in #formMessage:
//   name empty → "Please type your name."
//   age not a whole number → "Age must be a number."
//   age below 13 or above 19 → "This course is for ages 13–19."
//   otherwise → `Welcome, ${name}!`

const form = document.getElementById("signupForm");
const formMessage = document.getElementById("formMessage");

const nameInput = document.getElementById("nameInput");
const ageInput = document.getElementById("ageInput");

function isWholeNumber(value) {
  // Reject empty strings, whitespace-only strings, null, and booleans
  if (typeof value === "string" && value.trim() === "") return false;
  if (typeof value === "boolean" || value === null) return false;

  return Number.isInteger(Number(value));
}

form.addEventListener("submit", function (even) {
  // TODO
  even.preventDefault();

  const name = nameInput.value;
  const age = ageInput.value;

  if (name === "") {
    formMessage.textContent = "Please type your name.";
    return;
  }

  if (!isWholeNumber(age)) {
    formMessage.textContent = "Age must be a number.";
    return;
  }

  if (Number(age) < 13 || Number(age) > 19) {
    formMessage.textContent = "This course is for ages 13–19.";
    return;
  }

  formMessage.textContent = `Welcome, ${name}`;
});

// PRACTICE 2 — Make it reliable (7 min)
// This works when everything is fine. Add: response.ok check, try…catch, and the message
// "Could not load a dog — try again." in #dogStatus. Test it: DevTools → Network → Offline.
async function loadDog() {
  const statusMsg = document.getElementById("dogStatus");
  statusMsg.textContent = "Loading…";

  try {
    const response = await fetch("https://dog.ceo/api/breeds/image/random");

    if (!response.ok) {
      throw new Error(`Fetching dog failed: ${response.status}`);
    }
    const data = await response.json();
    document.getElementById("dog").src = data.message;
    statusMsg.textContent = "";
  } catch (error) {
    statusMsg.textContent = error;
  }
}
document.getElementById("dogButton").addEventListener("click", loadDog);

// PRACTICE 3 — filter() (5 min)
const cities = [
  "Skopje",
  "Ohrid",
  "Bitola",
  "Tetovo",
  "Kumanovo",
  "Prilep",
  "Struga",
];
const temps = [12, 18, 21, 9, 16, 24, 14];
// a) Log only the temperatures above 15 (filter).

const above15 = temps.filter(function (item) {
  return item > 15;
});
console.log(above15);
// b) Show in #cityList only the cities that include the text typed in #filterInput
//    (ignore capitals: toLowerCase). Update the list on every key press ("input" event).

const filterInput = document.getElementById("filterInput");
const cityList = document.getElementById("cityList");

filterInput.addEventListener("input", function () {
  const query = filterInput.value;

  const filteredCities = cities.filter(function (city) {
    return city.includes(query);
  });
  
  cityList.innerHTML = "";
  filteredCities.forEach(function (city) {
    cityList.innerHTML += `<li>${city}</li>`;
  });
});
