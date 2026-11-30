let getBookReviews = (books, isbn) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const book = books.find((b) => {
                console.log('isbn ', isbn, ' b.ISBN', b.ISBN)
                return b.ISBN == isbn
            }
            );
            console.log("book ", book)
            if (!book) {
                return reject("Book not found")
            }
            if(!book.reviews.length){
                return reject("No reviews found for the book")
            }
            resolve(book.reviews)
        }, 100);
    });
};

module.exports = getBookReviews;