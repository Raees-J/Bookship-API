const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');

// Task 5: Get book Review - 2 Points
router.get('/book/:bookId', (req, res) => {
  try {
    const { bookId } = req.params;
    const reviews = global.reviews.filter(r => r.bookId === parseInt(bookId));

    res.json({
      message: 'Reviews retrieved',
      bookId: parseInt(bookId),
      reviews,
      total: reviews.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Task 8: Add/Modify a book review - 2 Points (Registered Users)
router.post('/', verifyToken, (req, res) => {
  try {
    const { bookId, rating, comment } = req.body;

    // Validate input
    if (!bookId || !rating || !comment) {
      return res.status(400).json({ error: 'BookId, rating, and comment are required' });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    // Check if book exists
    const book = global.books.find(b => b.id === parseInt(bookId));
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    // Check if review already exists
    const existingReview = global.reviews.find(
      r => r.bookId === parseInt(bookId) && r.userId === req.user.id
    );

    if (existingReview) {
      // Modify existing review
      existingReview.rating = rating;
      existingReview.comment = comment;
      existingReview.updatedAt = new Date();

      return res.json({
        message: 'Review updated successfully',
        review: existingReview
      });
    }

    // Add new review
    const review = {
      id: global.reviews.length + 1,
      bookId: parseInt(bookId),
      userId: req.user.id,
      username: req.user.username,
      rating,
      comment,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    global.reviews.push(review);

    res.status(201).json({
      message: 'Review added successfully',
      review
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Task 9: Delete book review added by that particular user - 2 Points (Registered Users)
router.delete('/:reviewId', verifyToken, (req, res) => {
  try {
    const { reviewId } = req.params;

    // Find review
    const reviewIndex = global.reviews.findIndex(r => r.id === parseInt(reviewId));
    if (reviewIndex === -1) {
      return res.status(404).json({ error: 'Review not found' });
    }

    // Check if user owns the review
    const review = global.reviews[reviewIndex];
    if (review.userId !== req.user.id) {
      return res.status(403).json({ error: 'You can only delete your own reviews' });
    }

    // Delete review
    global.reviews.splice(reviewIndex, 1);

    res.json({
      message: 'Review deleted successfully',
      deletedReviewId: parseInt(reviewId)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
