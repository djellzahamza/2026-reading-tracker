const goal = 25;

let books = JSON.parse(localStorage.getItem("books")) || [];

function saveBooks() {
    localStorage.setItem("books", JSON.stringify(books));
}

function addBook() {
    const title    = document.getElementById("title").value.trim();
    const author   = document.getElementById("author").value.trim();
    const duration = document.getElementById("duration").value.trim();
    const month    = document.getElementById("month").value;
    const language = document.getElementById("language").value;

    if (!title || !author || !duration || !month || !language) {
        alert("Please fill all fields 💕");
        return;
    }

    books.push({ title, author, duration, month, language });
    saveBooks();
    renderBooks();
    clearForm();
}

function editBook(index) {
    const newTitle = prompt("Edit book title:", books[index].title);
    if (newTitle && newTitle.trim() !== "") {
        books[index].title = newTitle.trim();
        saveBooks();
        renderBooks();
    }
}

function deleteBook(index) {
    if (confirm("Delete this book? 💔")) {
        books.splice(index, 1);
        saveBooks();
        renderBooks();
    }
}

function clearForm() {
    document.getElementById("title").value    = "";
    document.getElementById("author").value   = "";
    document.getElementById("duration").value = "";
    document.getElementById("month").value    = "";
    document.getElementById("language").value = "";
}

function renderBookList() {
    const bookList = document.getElementById("bookList");
    bookList.innerHTML = "";

    books.forEach((book, index) => {
        const info = document.createElement("span");
        info.className = "book-info";
        info.textContent = `${book.title} by ${book.author} — ${book.duration} — ${book.month} — ${book.language}`;

        const editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.textContent = "✏";
        editBtn.dataset.testid = `edit-btn-${index}`;
        editBtn.onclick = () => editBook(index);

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "🗑";
        deleteBtn.dataset.testid = `delete-btn-${index}`;
        deleteBtn.onclick = () => deleteBook(index);

        const li = document.createElement("li");
        li.dataset.testid = `book-item-${index}`;
        li.append(info, editBtn, deleteBtn);
        bookList.appendChild(li);
    });
}

function renderMonthlySummary() {
    const monthlySummary = document.getElementById("monthlySummary");
    monthlySummary.innerHTML = "";

    const monthCounts = books.reduce((acc, book) => {
        acc[book.month] = (acc[book.month] || 0) + 1;
        return acc;
    }, {});

    for (const [month, count] of Object.entries(monthCounts)) {
        const p = document.createElement("p");
        p.textContent = `${month}: ${count} books`;
        p.dataset.testid = `month-summary-${month.toLowerCase()}`;
        monthlySummary.appendChild(p);
    }
}

function renderLanguageSummary() {
    const container = document.getElementById("languageSummary");
    container.innerHTML = "";

    const counts = books.reduce((acc, book) => {
        if (book.language) acc[book.language] = (acc[book.language] || 0) + 1;
        return acc;
    }, {});

    for (const [lang, count] of Object.entries(counts)) {
        const p = document.createElement("p");
        p.textContent = `${lang}: ${count} book${count !== 1 ? "s" : ""}`;
        p.dataset.testid = `language-summary-${lang.toLowerCase()}`;
        container.appendChild(p);
    }
}

function renderProgress() {
    const total   = books.length;
    const percent = Math.min((total / goal) * 100, 100);

    document.getElementById("progressFill").style.width = percent + "%";
    document.getElementById("progressText").textContent = `${total} / ${goal}`;
    document.getElementById("yearTotal").textContent    = total;
}

function renderBooks() {
    renderBookList();
    renderMonthlySummary();
    renderLanguageSummary();
    renderProgress();
}

renderBooks();
