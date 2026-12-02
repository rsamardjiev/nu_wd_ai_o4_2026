// Random Fruit Generator — Workshop 4 starter
const fruits = ["Apple", "Banana", "Cherry", "Orange", "Peach", "Mango"];
const history = [];   // newest first

const current = document.getElementById("current");
const historyList = document.getElementById("history");

function randomFruit() {
  const index = Math.floor(Math.random() * fruits.length);
  return fruits[index];
}

function renderHistory() {
  // TODO 1: clear the list first (why?)
  // TODO 2: loop over history with for...of
  //         create an <li>, set its textContent, append it to historyList
}

document.getElementById("generate").addEventListener("click", () => {
  const fruit = randomFruit();
  current.textContent = fruit;
  // TODO 3: add fruit to the START of history (hint: unshift)
  // TODO 4: keep only the last 5 (hint: if history.length > 5, pop())
  renderHistory();
});

// Extension: never show the same fruit twice in a row.
