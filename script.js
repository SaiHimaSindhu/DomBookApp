// constant image for all books
const IMAGE_URL =
  "https://m.media-amazon.com/images/I/71ZB18P3inL._SY522_.jpg";

// all books in memory
let books = [];
let sortAsc = true; // toggle A→Z / Z→A

const form = document.getElementById("book-form");
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const categorySelect = document.getElementById("category");
const sortBtn = document.getElementById("sort-btn");
const filterSelect = document.getElementById("filter-select");
const booksContainer = document.getElementById("books-container");

// add book
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const newBook = {
    id: Date.now(),
    title: titleInput.value.trim(),
    author: authorInput.value.trim(),
    category: categorySelect.value,
    imageUrl: IMAGE_URL
  };

  books.push(newBook);
  form.reset();
  renderBooks();
});

// sort toggle
sortBtn.addEventListener("click", function () {
  sortAsc = !sortAsc;
  sortBtn.textContent = sortAsc
    ? "Sort by Title A → Z"
    : "Sort by Title Z → A";
  renderBooks();
});

// filter
filterSelect.addEventListener("change", function () {
  renderBooks();
});

// delete by id
function deleteBook(id) {
  books = books.filter((b) => b.id !== id);
  renderBooks();
}

// render cards
function renderBooks() {
  booksContainer.innerHTML = "";

  // copy array for sorting
  let visibleBooks = [...books];

  // sort by title
  visibleBooks.sort((a, b) => {
    const t1 = a.title.toLowerCase();
    const t2 = b.title.toLowerCase();
    if (t1 < t2) return sortAsc ? -1 : 1;
    if (t1 > t2) return sortAsc ? 1 : -1;
    return 0;
  });

  // filter by category
  const filterValue = filterSelect.value;
  if (filterValue !== "All") {
    visibleBooks = visibleBooks.filter(
      (b) => b.category === filterValue
    );
  }

  // create DOM cards
  visibleBooks.forEach((book) => {
    const card = document.createElement("div");
    card.className = "book-card";

    card.innerHTML = `
      <img src="${book.imageUrl}" alt="${book.title}" />
      <h3>${book.title}</h3>
      <p>Author: ${book.author}</p>
      <p>Category: ${book.category}</p>
      <button class="delete-btn">Delete</button>
    `;

    card
      .querySelector(".delete-btn")
      .addEventListener("click", () => deleteBook(book.id));

    booksContainer.appendChild(card);
  });
}
