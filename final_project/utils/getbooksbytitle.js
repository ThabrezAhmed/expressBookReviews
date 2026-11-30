let getBookBytitle = (books, title) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const book = books.filter((b) => {
                return b.title == title
            }
            );
            if (!book || !book.length) {
                return reject("Book not found")
            }
            resolve(book)
        }, 100);
    });
};

module.exports = getBookBytitle;