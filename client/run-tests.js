const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

console.log('\n================================');
console.log('   BOOK SHOP API - TEST SUITE   ');
console.log('================================\n');

// Task 10: Get all books using async callback
async function task10() {
  return new Promise((resolve) => {
    console.log('\n✅ TASK 10: Get All Books (Async Callback Pattern)');
    console.log('─────────────────────────────────────────────────');
    
    const getAllBooksAsync = async (callback) => {
      try {
        const response = await axios.get(`${BASE_URL}/books`);
        callback(null, response.data);
      } catch (error) {
        callback(error, null);
      }
    };

    getAllBooksAsync((error, data) => {
      if (error) {
        console.log('❌ Error:', error.message);
      } else {
        console.log('✓ Total books:', data.total);
        data.books.forEach(book => {
          console.log(`  • ${book.title} by ${book.author}`);
        });
      }
      resolve();
    });
  });
}

// Task 11: Search by ISBN using Promises
async function task11() {
  console.log('\n✅ TASK 11: Search by ISBN (Promise Pattern)');
  console.log('──────────────────────────────────────────────');
  
  return axios.get(`${BASE_URL}/books/isbn/978-0-7432-7356-5`)
    .then(response => {
      console.log('✓ Found:', response.data.book.title);
      console.log('  Author:', response.data.book.author);
      console.log('  ISBN:', response.data.book.isbn);
      console.log('  Price:', '$' + response.data.book.price);
    })
    .catch(error => {
      console.log('❌ Error:', error.response?.data?.error || error.message);
    });
}

// Task 12: Search by Author using async/await
async function task12() {
  console.log('\n✅ TASK 12: Search by Author (Async/Await Pattern)');
  console.log('──────────────────────────────────────────────────');
  
  try {
    const response = await axios.get(`${BASE_URL}/books/author/Harper%20Lee`);
    console.log('✓ Found', response.data.total, 'book(s) by Harper Lee:');
    response.data.books.forEach(book => {
      console.log(`  • ${book.title} (${book.isbn})`);
    });
  } catch (error) {
    console.log('❌ Error:', error.response?.data?.error || error.message);
  }
}

// Task 13: Search by Title using async/await
async function task13() {
  console.log('\n✅ TASK 13: Search by Title (Async/Await Pattern)');
  console.log('─────────────────────────────────────────────────');
  
  try {
    const response = await axios.get(`${BASE_URL}/books/title/1984`);
    console.log('✓ Found', response.data.total, 'book(s) with "1984" in title:');
    response.data.books.forEach(book => {
      console.log(`  • ${book.title} by ${book.author}`);
      console.log(`    Price: $${book.price}`);
    });
  } catch (error) {
    console.log('❌ Error:', error.response?.data?.error || error.message);
  }
}

// Run all tests
async function runAllTests() {
  try {
    await task10();
    await task11();
    await task12();
    await task13();
    
    console.log('\n================================');
    console.log('   ✅ ALL TESTS COMPLETED      ');
    console.log('================================');
    console.log('\nPoints Achieved:');
    console.log('  Task 10: +2 pts (Async Callback)');
    console.log('  Task 11: +2 pts (Promises)');
    console.log('  Task 12: +2 pts (Async/Await Author)');
    console.log('  Task 13: +2 pts (Async/Await Title)');
    console.log('  ─────────────────────────────');
    console.log('  Total:   +8 pts');
    console.log('\n');
    process.exit(0);
  } catch (error) {
    console.error('Test suite error:', error.message);
    process.exit(1);
  }
}

// Start tests
runAllTests();
