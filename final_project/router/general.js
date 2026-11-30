const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
let getBookByAuthor = require('../utils/getbooksbyauthor.js');
let getBookByTitle = require('../utils/getbooksbytitle.js');
let getBookReview = require('../utils/getbookreview.js');

const public_users = express.Router();


public_users.post("/register", (req, res) => {
    //Write your code here
    const userName = req.body.username;
    const password = req.body.password;
    if(userName && password) {
        if(isValid(userName)){
            users.push({"userName": userName, "password": password})
            return res.status(201).json({message: "user created!"})
        } else {
            return res.status(400).json({message: "User Already exists!"})
        }
    } 
    return res.status(400).json({message: "Enter valid username & password"})
});

// Get the book list available in the shop
public_users.get('/', function (req, res) {
    //Write your code here
    return res.status(200).json(books);
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    const booksByISBN = new Promise((resolve, reject) => {
        setTimeout(() => {
            const book = books.find((b) => b.ISBN === isbn);
            if (!book) {
                reject("Book not found")
            }
            resolve(book)
        }, 1000)
    })
    booksByISBN.then((b) => {
        res.status(200).json(b);
    }).catch((err) => {
        res.status(400).json({ error: err });
    })
});

// Get book details based on author
public_users.get('/author/:author', function (req, res) {
    const author = req.params.author;
    getBookByAuthor(books, author).then(book => {
        res.status(200).json(book);
    }).catch((err) => {
        res.status(400).json({ error: err });
    })
});

// Get all books based on title
public_users.get('/title/:title', function (req, res) {
    const title = req.params.title;
    getBookByTitle(books, title).then(book => {
        res.status(200).json(book);
    }).catch((err) => {
        res.status(400).json({ error: err });
    })
});

//  Get book review
public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    getBookReview(books, isbn).then(book => {
        res.status(200).json(book);
    }).catch((err) => {
        res.status(400).json({ error: err });
    })
});

module.exports.general = public_users;
