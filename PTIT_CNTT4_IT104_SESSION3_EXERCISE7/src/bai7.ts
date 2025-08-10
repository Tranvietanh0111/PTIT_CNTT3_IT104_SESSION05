class Book {
    private id: number;
    private title: string;
    private author: string;

    constructor (id:number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
    }

    public getId(): number {
        return this.id;
    }

    public getInfoBook(): string {
        return `ID: ${this.id} - Tên Sách ${this.title} - Tác giả: ${this.author}` 
    }

    public setInfoBook(title: string, author: string) {
        this.title = title;
        this.author = author;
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

    public updateBookID (id:number, newTitle: string, newAuthor: string) {
        let book = this.books.find(check => check.getId() === id);
        if (book) {
            book.setInfoBook(newTitle, newAuthor);
            console.log("Đã cập nhật");
        } else {
            console.log("Khong có id đó");
            
        }
    }
}

let myLibrary = new Library();

myLibrary.addBook(new Book(1,"Conan", "Tác giả ABC"));
myLibrary.addBook(new Book(2,"Doraemon", "Tác giả ABCD"));
myLibrary.addBook(new Book(3,"Shin", "Tác giả ABCDE"));
myLibrary.addBook(new Book(4,"7 viên ngọc rồng", "Tác giả ABCDEF"));
myLibrary.addBook(new Book(5,"Sách 5", "Tác giả 5"));
console.log("Ban đâu");
myLibrary.showBooks();

myLibrary.updateBookID(5, "Naruto", "Tác giả update");
console.log("Sau updatw");
myLibrary.showBooks();