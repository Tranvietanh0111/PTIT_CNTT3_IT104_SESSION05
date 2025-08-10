class Book {
    constructor(id, title, author, year) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
    getId() {
        return this.id;
    }
    getInfoBook() {
        return `ID: ${this.id} - Tên Sách ${this.title} - Tác giả: ${this.author} - Năm: ${this.year}`;
    }
    setInfoBook(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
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
    updateBookId(id, newTitle, newAuthor, newYear) {
        let book = this.books.find(check => check.getId() === id);
        if (book) {
            book.setInfoBook(newTitle, newAuthor, newYear);
            console.log("Đã cập nhật");
        }
        else {
            console.log("Khong có id đó");
        }
    }
    deleteBookById(id) {
        let index = this.books.findIndex(book => book.getId() === id);
        if (index !== -1) {
            this.books.splice(index, 1);
            console.log("Đã xoá");
        }
        else {
            console.log("Không thấy id");
        }
    }
}
let myLibrary = new Library();
myLibrary.addBook(new Book(1, "Conan", "Tác giả ABC", 1994));
myLibrary.addBook(new Book(2, "Doraemon", "Tác giả ABCD", 1970));
myLibrary.addBook(new Book(3, "Shin", "Tác giả ABCDE", 1992));
myLibrary.addBook(new Book(4, "7 viên ngọc rồng", "Tác giả ABCDEF", 1984));
myLibrary.addBook(new Book(5, "Sách 5", "Tác giả 5", 2000));
console.log("Ban đầu:");
myLibrary.showBooks();
myLibrary.deleteBookById(3);
console.log("Sau khi xóa:");
myLibrary.showBooks();
myLibrary.updateBookId(5, "Naruto", "Tác giả update", 2005);
console.log("Sau khi cập nhật:");
myLibrary.showBooks();
