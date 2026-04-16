var express = require('express');
var router = express.Router();

let books = [
    {
        id: Date.now(),
        title: "Book1",
        author: "Author1",
        status: true
    },
    {
        id: Date.now(),
        title: "Book2",
        author: "Author2",
        status: false
    },
    {
        id: Date.now(),
        title: "Book3",
        author: "Author3",
        status: true
    }
];

router.post('/add', (req, res) => {
    const { title, author, status } = req.body;

    const newBook = {
        id: Date.now(),
        title: title,
        author: author,
        status: status
    }

    books.push(newBook);

    res.redirect(`/`);
})

router.post('/delete', (req, res) => {
    const id = +req.body.id;
    const bookDelete = books.filter(book => book.id === id);

    if (bookDelete !== -1) {
        books.splice(bookDelete, 1)
    }
    res.redirect(`/`);
})

router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express', books });
});

module.exports = router;
