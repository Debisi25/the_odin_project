const bookLibrary = [];

function Book(name, author, title, noOfPages, isRead) {
  const id = crypto.randomUUID();
  this.name = name;
  this.author = author;
  this.title = title;
  this.noOfPages = noOfPages;
  this.isRead = isRead;
  this.Id = id;

  this.book = {
    Name: name,
    Id: id,
    Author: author,
    Title: title,
    noOfPages: noOfPages,
    isRead: isRead,
  };
}
Book.prototype.addBook = function () {
  bookLibrary.push(this);
};

//creates a book row
function createBook(book) {
  // table cells row
  const bookRow = document.createElement("tr");
  // table cells
  //Bookding table cells to the row
  Object.values(book.book).forEach((bookValue) => {
    const bookColumn = document.createElement("td");
    bookColumn.textContent = bookValue;
    bookRow.appendChild(bookColumn);
  });
  return bookRow;
  //   book.appendChild(bookColumn);
}

// append books to the window
function displayBooks() {
  //table
  const tableDiv = document.querySelector(".tableDiv");
  tableDiv.innerHTML = "";
  const thr = document.createElement("tr");

  // table heads
  ["Name", "Id", "Author", "Title", "noOfPages", "Read"].forEach((th) => {
    const head = document.createElement("th");
    head.textContent = th;
    thr.appendChild(head);
  });
  //table heads row
  const bookTable = document.createElement("table");
  bookTable.appendChild(thr);
  bookLibrary.forEach((book) => bookTable.appendChild(createBook(book)));

  tableDiv.appendChild(bookTable);
}

const book1 = new Book("scholar", "me", "chronicles", 32, false);
book1.addBook();

// const object = {
//   class: "shit",
//   gender: male,
// };

// log;
