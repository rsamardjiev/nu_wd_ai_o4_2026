// "AI-generated" render function. It works for normal titles… but what is the risk?
// Try adding a book whose title is:  <img src=x onerror="document.body.style.background='red'">
function renderBooksAI(list) {
  tbody.innerHTML = "";
  for (const book of list) {
    tbody.innerHTML += `<tr><td>${book.title}</td><td>${book.author}</td><td>${book.year}</td></tr>`;
  }
}
// Task: explain what happens and why, then rewrite it with createElement + textContent.
// (Answer: innerHTML runs any HTML in user text, so a user can inject code — cross-site scripting.
//  textContent shows it as plain text. The starter's createRow() is the safe version.)
