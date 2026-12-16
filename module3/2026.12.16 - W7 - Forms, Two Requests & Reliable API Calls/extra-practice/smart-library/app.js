// Smart Library — Workshop 7 starter (pairs)
const tbody = document.querySelector("#books");
const emptyText = document.querySelector("#empty");
const searchInput = document.querySelector("#search");
const form = document.querySelector("#add-form");
const formError = document.querySelector("#form-error");

function createRow(book) {
  const row = document.createElement("tr");
  for (const value of [book.title, book.author, book.year]) {
    const cell = document.createElement("td");
    cell.textContent = value;
    row.append(cell);
  }
  const status = document.createElement("td");
  status.textContent = book.isAvailable ? "Available" : "Borrowed";
  row.append(status);
  return row;
}

function renderBooks(list) {
  tbody.innerHTML = "";
  for (const book of list) {
    tbody.append(createRow(book));
  }
  emptyText.textContent = list.length === 0 ? "No books found." : "";
}

function searchBooks(list, text) {
  const query = text.trim().toLowerCase();
  // TODO 1: return only the books whose title (lowercased) includes query
  //         hint: list.filter(function (book) { return …; })
  return list;
}

searchInput.addEventListener("input", function () {
  renderBooks(searchBooks(books, searchInput.value));
});

form.addEventListener("submit", function (event) {
  event.preventDefault();               // what would happen without this?
  const title = form.querySelector("#title").value.trim();
  const author = form.querySelector("#author").value.trim();
  const year = Number(form.querySelector("#year").value);

  // TODO 2: if title or author is empty → formError.textContent = "Title and author are required." and return
  // TODO 3: if year is not a whole number (Number.isInteger) or is below 1000 → show a message and return
  // TODO 4: push { title: title, author: author, year: year, isAvailable: true } into books,
  //         clear formError, reset the form and call renderBooks(searchBooks(books, searchInput.value))
});

renderBooks(books);
