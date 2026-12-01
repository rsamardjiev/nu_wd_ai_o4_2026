// Weather Card — Workshop 1 mini-project (starter)
// The weather is made up for now. In Workshop 5 it will come live from the internet!

// 1. Store the elements in variables (done for you)
const city = document.getElementById("city");
const temp = document.getElementById("temp");
const condition = document.getElementById("condition");
const skopjeButton = document.getElementById("skopje");
const ohridButton = document.getElementById("ohrid");
const bitolaButton = document.getElementById("bitola");
const kavadarciButton = document.getElementById("kavadarci");

// 2. The Skopje button is finished. Read it and explain it to your partner.
skopjeButton.addEventListener("click", function () {
  city.innerText = "Skopje";
  temp.innerText = "18°C";
  condition.innerText = "Sunny";
  document.body.style.backgroundColor = "#fff4c2";
});

// TODO 3: store the #ohrid button in a const variable and make it show
//         "Ohrid", "15°C", "Cloudy" and a different background colour.

ohridButton.addEventListener("click", function () {
  city.innerText = "Ohrid";
  temp.innerText = "15°C";
  condition.innerText = "Cloudy";
  document.body.style.backgroundColor = "#4e9aae";
});

// TODO 4: do the same for #bitola ("Bitola", "9°C", "Rainy").
bitolaButton.addEventListener("click", function () {
  city.innerText = "Bitola";
  temp.innerText = "9°C";
  condition.innerText = "Rainy";
  document.body.style.backgroundColor = "#76e1b8";
});
// Extension: add a fourth city of your choice (add the button in index.html too),
//            or change the colour of the temperature text for cold cities (temp.style.color).

kavadarciButton.addEventListener("click", function () {
  city.innerText = "Kavadarci";
  temp.innerText = "31°C";
  condition.innerText = "Hot";
  document.body.style.backgroundColor = "#f35120";
});