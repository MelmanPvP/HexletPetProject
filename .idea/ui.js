const bookList = document.querySelector('#book-list');
const emptyMessage = document.querySelector('#empty-message');
const totalCount = document.querySelector('#total-count');
const readCount = document.querySelector('#read-count');
const plannedCount = document.querySelector('#planned-count');
const resultsLabel = document.querySelector('#results-label');

export function renderBooks(books, filter, searchQuery) {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const visibleBooks = books.filter((book) => {
        const matchesFilter = filter === 'all' || book.status === filter;
        const searchableText = `${book.title} ${book.author}`.toLowerCase();
        return matchesFilter && searchableText.includes(normalizedQuery);
    });

    bookList.replaceChildren();

    visibleBooks.forEach((book) => {
        const item = document.createElement('li');
        item.className = 'book-item';
        item.dataset.id = book.id;

        const info = document.createElement('div');
        info.className = 'book-info';

        const title = document.createElement('p');
        title.className = 'book-title';
        title.textContent = book.title;

        const author = document.createElement('p');
        author.className = 'book-author';
        author.textContent = book.author;

        info.append(title, author);

        const actions = document.createElement('div');
        actions.className = 'book-actions';

        const status = document.createElement('span');
        status.className = `status ${book.status}`;
        status.textContent = book.status === 'read' ? 'Прочитано' : 'В планах';

        const toggleButton = document.createElement('button');
        toggleButton.className = 'action-button';
        toggleButton.type = 'button';
        toggleButton.dataset.action = 'toggle';
        toggleButton.textContent = book.status === 'read' ? 'Вернуть в планы' : 'Отметить прочитанной';
        toggleButton.setAttribute('aria-label', `${toggleButton.textContent}: ${book.title}`);

        const deleteButton = document.createElement('button');
        deleteButton.className = 'action-button delete-button';
        deleteButton.type = 'button';
        deleteButton.dataset.action = 'delete';
        deleteButton.textContent = 'Удалить';
        deleteButton.setAttribute('aria-label', `Удалить книгу ${book.title}`);

        actions.append(status, toggleButton, deleteButton);
        item.append(info, actions);
        bookList.append(item);
    });

    emptyMessage.style.display = visibleBooks.length === 0 ? 'block' : 'none';
    if (books.length === 0) {
        emptyMessage.textContent = 'Пока книг нет. Добавь первую книгу выше!';
    } else if (visibleBooks.length === 0) {
        emptyMessage.textContent = 'По этому запросу книги не найдены.';
    }

    totalCount.textContent = books.length;
    readCount.textContent = books.filter((book) => book.status === 'read').length;
    plannedCount.textContent = books.filter((book) => book.status === 'planned').length;
    resultsLabel.textContent = `Показано: ${visibleBooks.length}`;
}
