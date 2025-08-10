class Book {
    private id: number;
    private title: string;
    private author: string;

    constructor (id:number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
    }

    public getTitle(): string {
        return this.title;
    }

    public getInfoBook(): string {
        return `ID: ${this.id} - Tên Sách ${this.title} - Tác giả: ${this.author}` 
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

    public searchBookTitle (title: string) {
        let titleBook = this.books.filter(check => check.getTitle().toLocaleLowerCase().includes(title.toLocaleLowerCase()));
        if (titleBook.length > 0) {
            titleBook.forEach (b => console.log(b.getInfoBook()));
        } else {
            console.log("Không tim thầy");
            
        }
    }
}

let myLibrary = new Library();

myLibrary.addBook(new Book(1,"Conan", "Tác giả ABC"));
myLibrary.addBook(new Book(2,"Doraemon", "Tác giả ABCD"));
myLibrary.addBook(new Book(3,"Shin", "Tác giả ABCDE"));
myLibrary.addBook(new Book(4,"7 viên ngọc rồng", "Tác giả ABCDEF"));
myLibrary.addBook(new Book(5,"Sách 5", "Tác giả 5"));
myLibrary.showBooks();

console.log("SEARCH");
myLibrary.searchBookTitle("conan");
myLibrary.searchBookTitle("sách");
myLibrary.searchBookTitle("naruto");