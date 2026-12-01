// Celsius to Fahrenheit — Workshop 3 (guided)
function celsiusToFahrenheit(celsius) {
  return celsius * 9 / 5 + 32;
}

console.log(celsiusToFahrenheit(0));    // 32
console.log(celsiusToFahrenheit(100));  // 212

const celsiusInput = document.getElementById("celsiusInput");
const result = document.getElementById("result");

document.getElementById("convertButton").addEventListener("click", function () {
  const celsius = Number(celsiusInput.value);
  result.innerText = celsius + "°C is " + celsiusToFahrenheit(celsius) + "°F";
});
