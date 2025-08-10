class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }
    getInfoBook() {
        return `Tên sách là ${this.title} - Tác giả ${this.author}`;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        this.books.forEach((book, index) => {
            console.log(`Vị trí ${index + 1} - ${book.getInfoBook()}`);
        });
    }
}
let myLibrary = new Library();
myLibrary.addBook(new Book("Conan", "Tác giả ABC"));
myLibrary.addBook(new Book("Doraemon", "Tác giả ABCD"));
myLibrary.addBook(new Book("Shin", "Tác giả ABCDE"));
myLibrary.addBook(new Book("7 viên ngọc rồng", "Tác giả ABCDEF"));
myLibrary.addBook(new Book("Sách 5", "Tác giả 5"));
myLibrary.showBooks();
