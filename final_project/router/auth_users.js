const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

const isValid = (username) => { //returns boolean
    //write code to check is the username is valid
    const user = users.filter(u => u.userName === username);
    if (user.length === 0) {
        return true;
    }
    return false;
}

const isValidLoginUser = (username) => { //returns boolean
    //write code to check is the username is valid
    const user = users.filter(u => u.userName === username);
    if (user.length === 0) {
        return false;
    }
    return true;
}

const authenticatedUser = (username, password) => { //returns boolean
    //write code to check if username and password match the one we have in records.
    if (isValidLoginUser(username)) {
        const verifiedUser = users.filter((usr) => {
            return usr.userName === username && usr.password === password
        });
        if (verifiedUser.length > 0) {
            return true;
        }
        return false;
    }
    return false;
}

//only registered users can login
regd_users.post("/login", (req, res) => {
    //Write your code here
    const userName = req.body.username;
    const password = req.body.password;
    const authUser = authenticatedUser(userName, password);
    console.log('authUser ',authUser);
    if(!authUser){
        return res.status(401).json({message: "Invalid Username or password"})
    }
    const accessToken = jwt.sign({
        data: userName
    }, 'access', {expiresIn: 60*60});

    req.session.authorization = {
        accessToken,
        userName
    }
    res.send({message: "User Logged in Successfully"});
});

// Add a book review
regd_users.put("/auth/review/:isbn", (req, res) => {
    //Write your code here
    let sessionUser = req.session.authorization.userName;
    let isbn = req.params.isbn;
    let reviewquery = req.query.review;
    const reviewPayload = {
        user: sessionUser,
        message: reviewquery
    };
    books = books.map(b => {
        return {
            ...b,
            reviews: [
                ...b.reviews,
                ...(b.ISBN === isbn
                    ? [reviewPayload]
                    : [])
            ]
        };
    });
    return res.status(201).json({message: "reviews added", books})
});

regd_users.delete("/auth/review/:isbn", (req, res) => {
    const sessionUser = req.session.authorization.userName;
    const isbn = req.params.isbn;

    const bookIdx = books.findIndex((b) => b.ISBN === isbn);

    if (bookIdx === -1) {
        return res.status(404).json({ message: `Book with ISBN ${isbn} not found` });
    }

    const initialReviewCount = books[bookIdx].reviews.length;

    books = books.map((b) => {
        if (b.ISBN === isbn) {
            return {
                ...b,
                reviews: b.reviews.filter((r) => r.user !== sessionUser)
            };
        }
        return b;
    });

    if (books[bookIdx].reviews.length === initialReviewCount) {
        return res.status(404).json({ message: "No review found for the user on the specified book" });
    }

    return res.status(200).json({ message: "Review deleted successfully", books });
});


module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
