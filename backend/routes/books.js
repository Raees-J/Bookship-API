const express = require('express');
const router = express.Router();

// Task 1: Get the book list available in the shop - 2 Points
router.get('/', (req, res) => {
  try {
    res.json({
      message: 'Book list retrieved successfully',
      books: global.books,
      total: global.books.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Task 2: Get the books based on ISBN - 2 Points
router.get('/isbn/:isbn', (req, res) => {
  try {
    const { isbn } = req.params;
    const book = global.books.find(b => b.isbn === isbn);

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.json({
      message: 'Book found',
      book
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Task 3: Get all books by Author - 2 Points
router.get('/author/:author', (req, res) => {
  try {
    const { author } = req.params;
    const books = global.books.filter(b => 
      b.author.toLowerCase().includes(author.toLowerCase())
    );

    if (books.length === 0) {
      return res.status(404).json({ error: 'No books found by this author' });
    }

    res.json({
      message: 'Books found',
      books,
      total: books.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Task 4: Get all books based on Title - 2 Points
router.get('/title/:title', (req, res) => {
  try {
    const { title } = req.params;
    const books = global.books.filter(b => 
      b.title.toLowerCase().includes(title.toLowerCase())
    );

    if (books.length === 0) {
      return res.status(404).json({ error: 'No books found with this title' });
    }

    res.json({
      message: 'Books found',
      books,
      total: books.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
