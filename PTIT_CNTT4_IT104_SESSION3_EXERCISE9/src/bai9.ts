class Book {
    private id: number;
    private title: string;
    private author: string;
    private year: number;

    constructor (id:number, title: string, author: string, year:number) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }

    public getId(): number {
        return this.id;
    }

    public getInfoBook(): string {
        return `ID: ${this.id} - Tên Sách ${this.title} - Tác giả: ${this.author} - Năm: ${this.year}` 
    }

    public setInfoBook(title: string, author: string, year:number) {
        this.title = title;
        this.author = author;
        this.year = year;
    }
}

class Library {
    private books: Book[] = [];

    public addBook(book: Book): void {
        this.books.push(book);
    }

    public showBooks(): void {
        this.books.forEach((book, index) => {
            console.log(`Vị trí ${index +1} - ${book.getInfoBook()}`); 
        })
    }

    public updateBookId (id:number, newTitle: string, newAuthor: string, newYear: number) {
        let book = this.books.find(check => check.getId() === id);
        if (book) {
            book.setInfoBook(newTitle, newAuthor, newYear);
            console.log("Đã cập nhật");
        } else {
            console.log("Khong có id đó");
            
        }
    }

    public deleteBookById(id: number): void {
        let index = this.books.findIndex(book => book.getId() === id);
        if (index !== -1) {
            this.books.splice(index, 1);
            console.log("Đã xoá");
        } else {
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