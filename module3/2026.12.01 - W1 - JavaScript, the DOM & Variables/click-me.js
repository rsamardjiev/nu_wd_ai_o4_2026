// Workshop 1 — guided examples. Open the Console (right-click → Inspect → Console).
console.log("This is a message in the console");

// Changing the page
document.getElementById("title").innerText = "Hi from JavaScript!";
document.getElementById("title").style.color = "red";

// Your first event — rewritten with variables
const button = document.getElementById("myButton");
const message = document.getElementById("message");

button.addEventListener("click", function () {
  message.innerText = "Button clicked!";
  message.style.color = "green";
  message.style.backgroundColor = "yellow";
});
