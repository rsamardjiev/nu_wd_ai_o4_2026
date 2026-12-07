// Workshop 5 — objects and arrays of objects (guided)
const books = [
  { title: "Matilda", author: "Roald Dahl", year: 1988 },
  { title: "Wonder", author: "R. J. Palacio", year: 2012 },
  { title: "Holes", author: "Louis Sachar", year: 1998 },
];

const cards = document.getElementById("cards");

for (const book of books) {
  const card = document.createElement("article");
  const heading = document.createElement("h3");
  heading.textContent = book.title;
  const details = document.createElement("p");
  details.textContent = book.author + ", " + book.year;
  card.append(heading, details);
  cards.append(card);
}
