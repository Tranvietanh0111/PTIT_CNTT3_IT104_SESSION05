class Book {
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getId() {
        return this.id;
    }
    getInfoBook() {
        return `ID: ${this.id} - Tên Sách ${this.title} - Tác giả: ${this.author}`;
    }
    setInfoBook(title, author) {
        this.title = title;
        this.author = author;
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
    updateBookID(id, newTitle, newAuthor) {
        let book = this.books.find(check => check.getId() === id);
        if (book) {
            book.setInfoBook(newTitle, newAuthor);
            console.log("Đã cập nhật");
        }
        else {
            console.log("Khong có id đó");
        }
    }
}
let myLibrary = new Library();
myLibrary.addBook(new Book(1, "Conan", "Tác giả ABC"));
myLibrary.addBook(new Book(2, "Doraemon", "Tác giả ABCD"));
myLibrary.addBook(new Book(3, "Shin", "Tác giả ABCDE"));
myLibrary.addBook(new Book(4, "7 viên ngọc rồng", "Tác giả ABCDEF"));
myLibrary.addBook(new Book(5, "Sách 5", "Tác giả 5"));
console.log("Ban đâu");
myLibrary.showBooks();
myLibrary.updateBookID(5, "Naruto", "Tác giả update");
console.log("Sau updatw");
myLibrary.showBooks();
