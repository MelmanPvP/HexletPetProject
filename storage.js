const STORAGE_KEY = 'my-book-shelf';

export function loadBooks() {
    try {
        const savedBooks = localStorage.getItem(STORAGE_KEY);
        return savedBooks ? JSON.parse(savedBooks) : [];
    } catch {
        return [];
    }
}

export function saveBooks(books) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}
