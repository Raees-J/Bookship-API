const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

// Task 10: Get all books – Using async callback function – 2 Points
const getAllBooksAsync = async (callback) => {
  try {
    console.log('\n=== Task 10: Get All Books (Async Callback) ===');
    const response = await axios.get(`${BASE_URL}/books`);
    console.log('Books:', response.data);
    callback(null, response.data);
  } catch (error) {
    console.error('Error:', error.message);
    callback(error, null);
  }
};

// Task 11: Search by ISBN – Using Promises – 2 Points
const searchByISBN = (isbn) => {
  console.log('\n=== Task 11: Search by ISBN (Promises) ===');
  return axios.get(`${BASE_URL}/books/isbn/${isbn}`)
    .then(response => {
      console.log('Book found:', response.data);
      return response.data;
    })
    .catch(error => {
      console.error('Error:', error.response?.data?.error || error.message);
      throw error;
    });
};

// Task 12: Search by Author – 2 Points
const searchByAuthor = async (author) => {
  try {
    console.log('\n=== Task 12: Search by Author (Async/Await) ===');
    const response = await axios.get(`${BASE_URL}/books/author/${author}`);
    console.log('Books by author:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error:', error.response?.data?.error || error.message);
    throw error;
  }
};

// Task 13: Search by Title - 2 Points
const searchByTitle = async (title) => {
  try {
    console.log('\n=== Task 13: Search by Title (Async/Await) ===');
    const response = await axios.get(`${BASE_URL}/books/title/${title}`);
    console.log('Books by title:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error:', error.response?.data?.error || error.message);
    throw error;
  }
};

// Helper function for user registration
const registerUser = async (username, password, email) => {
  try {
    console.log('\n=== Register User ===');
    const response = await axios.post(`${BASE_URL}/auth/register`, {
      username,
      password,
      email
    });
    console.log('Registration successful:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error:', error.response?.data?.error || error.message);
    throw error;
  }
};

// Helper function for user login
const loginUser = async (username, password) => {
  try {
    console.log('\n=== Login User ===');
    const response = await axios.post(`${BASE_URL}/auth/login`, {
      username,
      password
    });
    console.log('Login successful:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error:', error.response?.data?.error || error.message);
    throw error;
  }
};

// Helper function to get book reviews
const getReviews = async (bookId) => {
  try {
    console.log('\n=== Get Reviews for Book ID:', bookId, '===');
    const response = await axios.get(`${BASE_URL}/reviews/book/${bookId}`);
    console.log('Reviews:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error:', error.response?.data?.error || error.message);
    throw error;
  }
};

// Helper function to add a review (requires authentication)
const addReview = async (token, bookId, rating, comment) => {
  try {
    console.log('\n=== Add Review ===');
    const response = await axios.post(`${BASE_URL}/reviews`, 
      { bookId, rating, comment },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log('Review added:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error:', error.response?.data?.error || error.message);
    throw error;
  }
};

// Helper function to delete a review (requires authentication)
const deleteReview = async (token, reviewId) => {
  try {
    console.log('\n=== Delete Review ===');
    const response = await axios.delete(`${BASE_URL}/reviews/${reviewId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('Review deleted:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error:', error.response?.data?.error || error.message);
    throw error;
  }
};

module.exports = {
  getAllBooksAsync,
  searchByISBN,
  searchByAuthor,
  searchByTitle,
  registerUser,
  loginUser,
  getReviews,
  addReview,
  deleteReview
};
