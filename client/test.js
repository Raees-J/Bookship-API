const {
  getAllBooksAsync,
  searchByISBN,
  searchByAuthor,
  searchByTitle,
  registerUser,
  loginUser,
  getReviews,
  addReview,
  deleteReview
} = require('./index');

// Test function
const runTests = async () => {
  try {
    // Task 10: Get all books using async callback
    await new Promise((resolve) => {
      getAllBooksAsync((error, data) => {
        if (error) {
          console.error('Failed to get books:', error.message);
        }
        resolve();
      });
    });

    // Task 11: Search by ISBN using Promises
    await searchByISBN('978-0-7432-7356-5');

    // Task 12: Search by Author
    await searchByAuthor('Harper Lee');

    // Task 13: Search by Title
    await searchByTitle('1984');

    // Test user registration
    const registerResponse = await registerUser('testuser', 'password123', 'test@example.com');

    // Test user login
    const loginResponse = await loginUser('testuser', 'password123');
    const token = loginResponse.token;

    // Get reviews for book 1
    await getReviews(1);

    // Add a review (requires authentication)
    await addReview(token, 1, 5, 'Great book! Really enjoyed it.');

    // Get reviews again
    await getReviews(1);

    console.log('\n=== All tests completed successfully ===');
  } catch (error) {
    console.error('Test failed:', error.message);
  }
};

// Run tests
runTests();
