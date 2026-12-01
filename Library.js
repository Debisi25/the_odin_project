const bookLibrary = [];

function Book(author, title, noOfPages, isRead) {
  this.id = crypto.randomUUID();
  this.author = author;
  this.title = title;
  this.noOfPages = noOfPages;
  this.isRead = isRead;
}

Book.prototype.addBook = function () {
  bookLibrary.push(this);
};

function createBook() {
  const author = document.querySelector("#Author").value;
  const title = document.querySelector("#Title").value;
  const noOfPages = Number(document.querySelector("#noOfPages").value);
  const isRead = document.querySelector("#read").checked;

  const book = new Book(author, title, noOfPages, isRead);
  book.addBook();
  return book;
}

function createBookRow(book) {
  const row = document.createElement("tr");
  const values = [
    book.id.slice(0, 4),
    book.author,
    book.title,
    book.noOfPages,
    book.isRead ? "Yes" : "No",
  ];

  values.forEach((value) => {
    const cell = document.createElement("td");
    cell.textContent = value;
    row.appendChild(cell);
  });
  return row;
}

function displayBooks() {
  const tableDiv = document.querySelector(".tableDiv");
  const displayBtn = document.querySelector("#display-btn");

  if (tableDiv.innerHTML !== "") {
    tableDiv.innerHTML = "";
    displayBtn.textContent = "Show books";
    return;
  }

  const table = document.createElement("table");
  const headRow = document.createElement("tr");
  ["Id", "Author", "Title", "Pages", "Read"].forEach((text) => {
    const th = document.createElement("th");
    th.textContent = text;
    headRow.appendChild(th);
  });
  table.appendChild(headRow);

  bookLibrary.forEach((book) => table.appendChild(createBookRow(book)));
  tableDiv.appendChild(table);
  displayBtn.textContent = "Hide books";
}

// wiring (browser only)
document.querySelector("#addBook-form").addEventListener("submit", (event) => {
  event.preventDefault();
  createBook();
  event.target.reset();
  displayBooks();
  document.querySelector("#addBook_dialog").close();
});

document.querySelector("#display-btn").addEventListener("click", displayBooks);

const book1 = new Book("Author 1", "Title 1", 100, true);
const book2 = new Book("Author 2", "Title 2", 200, false);
book1.addBook();
book2.addBook();
