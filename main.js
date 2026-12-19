import { loadBooks, saveBooks } from './storage.js';
import { renderBooks } from './ui.js';

const form = document.querySelector('#book-form');
const titleInput = document.querySelector('#book-title');
const authorInput = document.querySelector('#book-author');
const statusInput = document.querySelector('#book-status');
const searchInput = document.querySelector('#search-input');
const filterButtons = document.querySelectorAll('.filter-button');
const bookList = document.querySelector('#book-list');

let books = loadBooks();
let activeFilter = 'all';

function updateView() {
    renderBooks(books, activeFilter, searchInput.value);
}

function persistAndRender() {
    saveBooks(books);
    updateView();
}

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const title = titleInput.value.trim();
    const author = authorInput.value.trim();

    if (!title || !author) return;

    books.unshift({
        id: crypto.randomUUID(),
        title,
        author,
        status: statusInput.value,
    });

    form.reset();
    persistAndRender();
    titleInput.focus();
});

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        activeFilter = button.dataset.filter;

        filterButtons.forEach((filterButton) => {
            filterButton.classList.toggle('active', filterButton === button);
        });

        updateView();
    });
});

searchInput.addEventListener('input', updateView);

bookList.addEventListener('click', (event) => {
    const actionButton = event.target.closest('button[data-action]');
    if (!actionButton) return;

    const bookItem = actionButton.closest('.book-item');
    const book = books.find((item) => item.id === bookItem.dataset.id);
    if (!book) return;

    if (actionButton.dataset.action === 'delete') {
        books = books.filter((item) => item.id !== book.id);
    }

    if (actionButton.dataset.action === 'toggle') {
        book.status = book.status === 'read' ? 'planned' : 'read';
    }

    persistAndRender();
});

updateView();
