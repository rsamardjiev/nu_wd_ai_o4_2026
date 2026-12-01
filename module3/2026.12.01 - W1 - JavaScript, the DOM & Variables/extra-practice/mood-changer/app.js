// Mood Changer — Workshop 1 starter
// 1. Store the elements in variables (done for you)
const message = document.getElementById("message");
const happyButton = document.getElementById("happy");

// 2. The Happy button is finished. Read it and explain it to your partner.
happyButton.addEventListener("click", function () {
  message.innerText = "Feeling happy!";
  message.style.color = "#232f48";
  document.body.style.backgroundColor = "#d9f50e";
});

// TODO 3: store the #calm button in a const variable,
//         then make it change the message, the text colour and the background colour.

// TODO 4: do the same for the #sleepy button.

// Extension: change the font size too (message.style.fontSize = "40px"), or add a mood of your own.
