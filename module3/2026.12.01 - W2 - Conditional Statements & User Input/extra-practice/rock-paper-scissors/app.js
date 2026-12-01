// Rock-Paper-Scissors — Workshop 2 (stretch)
const p1 = document.getElementById("p1");
const p2 = document.getElementById("p2");
const winner = document.getElementById("winner");

document.getElementById("playButton").addEventListener("click", function () {
  const a = p1.value;
  const b = p2.value;
  // TODO: same choice → "Draw"
  // TODO: rock beats scissors, paper beats rock, scissors beat paper → "Player 1 wins"
  //       hint: (a === "rock" && b === "scissors") || (…) || (…)
  // TODO: otherwise → "Player 2 wins"
});
