const library = [];
const libraryDiv = document.getElementById("library");
const form = document.getElementById("bookForm");
const newBookBtn = document.getElementById("newBookBtn");

// Book constructor
function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

// Render library
function displayBooks() {
    libraryDiv.innerHTML = "";

    library.forEach((book, index) => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <h3>${book.title}</h3>
            <p>Author: ${book.author}</p>
            <p>Pages: ${book.pages}</p>
            <p>Status: ${book.read ? "Read" : "Not read"}</p>
            <button onclick="toggleRead(${index})">Toggle Read</button>
            <button onclick="removeBook(${index})">Remove</button>
        `;

        libraryDiv.appendChild(card);
    });
}

// Toggle read status
function toggleRead(index) {
    library[index].read = !library[index].read;
    displayBooks();
}

// Remove book
function removeBook(index) {
    library.splice(index, 1);
    displayBooks();
}

// Show / hide form
newBookBtn.addEventListener("click", () => {
    form.classList.toggle("hidden");
});

// Add book
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const pages = document.getElementById("pages").value;
    const read = document.getElementById("read").checked;

    const newBook = new Book(title, author, pages, read);
    library.push(newBook);

    form.reset();
    form.classList.add("hidden");
    displayBooks();
});
