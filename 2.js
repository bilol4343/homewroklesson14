class BookList {
  constructor() {
    this.books = [];         
    this.favoriteBook = "";  
  }

  addBook(title, author) {
    this.books.push({ title, author });
  }

  setFavoriteBook(title) {
    this.favoriteBook = title;
  }

  getBooksList() {
    console.log("Kitoblar ro'yxati:");
    this.books.forEach(book => {
      console.log(`${book.title}, muallif: ${book.author}`);
    });
  }

  getFavoriteBook() {
    if (this.favoriteBook) {
      console.log(`Sevimli kitobingiz: ${this.favoriteBook}`);
    } else {
      console.log("Sevimli kitob tanlanmagan.");
    }
  }
}

let myBooks = new BookList();

myBooks.addBook("Otkan kunlar", "Abdulla Qodiriy");
myBooks.addBook("Mehrobdan chayon", "Abdulla Qodiriy");
myBooks.addBook("Kecha va kunduz", "Cholpon");


myBooks.getBooksList();

myBooks.setFavoriteBook("1984");
myBooks.getFavoriteBook();
