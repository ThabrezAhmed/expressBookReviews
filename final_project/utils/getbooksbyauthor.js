let getBookByAuthor = (books, author) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('author ', author)
            const book = books.find((b) => {
                return b.author == author
            }
            );
            if (!book) {
                return reject("Book not found")
            }
            resolve(book)
        }, 100);
    });
};

module.exports = getBookByAuthor;