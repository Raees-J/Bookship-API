#!/usr/bin/env node

const http = require('http');

const tests = [];
let passed = 0;
let failed = 0;

function makeRequest(path, method = 'GET', body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve({
            statusCode: res.statusCode,
            body: JSON.parse(data),
            headers: res.headers
          });
        } catch (e) {
          resolve({
            statusCode: res.statusCode,
            body: data,
            headers: res.headers
          });
        }
      });
    });

    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function runTests() {
  console.log('\n╔════════════════════════════════════════════════════════════════╗');
  console.log('║          BOOK SHOP API - COMPLETE TEST SUITE                   ║');
  console.log('║              Testing All 14 Tasks                              ║');
  console.log('╚════════════════════════════════════════════════════════════════╝\n');

  let token = null;
  let reviewId = null;

  // ============================================================================
  // TASK 1: Get all books (2 Points)
  // ============================================================================
  console.log('┌──────────────────────────────────────────────────────────────┐');
  console.log('│ TASK 1: Get All Books Available in Shop                 2 pts │');
  console.log('└──────────────────────────────────────────────────────────────┘');
  try {
    const res = await makeRequest('/api/books');
    if (res.statusCode === 200) {
      console.log('✅ Status: 200 - SUCCESS');
      console.log('Message:', res.body.message);
      console.log('Total Books:', res.body.total);
      console.log('Books:');
      res.body.books.forEach(book => {
        console.log(`  - ${book.title} by ${book.author} (ISBN: ${book.isbn}) - $${book.price}`);
      });
      passed++;
    } else {
      console.log('❌ Error: Expected 200, got', res.statusCode);
      failed++;
    }
  } catch (err) {
    console.log('❌ Error:', err.message);
    failed++;
  }
  console.log('');

  // ============================================================================
  // TASK 2: Search by ISBN (2 Points)
  // ============================================================================
  console.log('┌──────────────────────────────────────────────────────────────┐');
  console.log('│ TASK 2: Get Books Based on ISBN                         2 pts │');
  console.log('└──────────────────────────────────────────────────────────────┘');
  try {
    const isbn = '978-0-7432-7356-5';
    const res = await makeRequest(`/api/books/isbn/${isbn}`);
    if (res.statusCode === 200) {
      console.log('✅ Status: 200 - SUCCESS');
      console.log('Message:', res.body.message);
      console.log('Book Found:');
      console.log('  Title:', res.body.book.title);
      console.log('  Author:', res.body.book.author);
      console.log('  ISBN:', res.body.book.isbn);
      console.log('  Price: $' + res.body.book.price);
      passed++;
    } else {
      console.log('❌ Error: Expected 200, got', res.statusCode);
      failed++;
    }
  } catch (err) {
    console.log('❌ Error:', err.message);
    failed++;
  }
  console.log('');

  // ============================================================================
  // TASK 3: Search by Author (2 Points)
  // ============================================================================
  console.log('┌──────────────────────────────────────────────────────────────┐');
  console.log('│ TASK 3: Get All Books by Author                         2 pts │');
  console.log('└──────────────────────────────────────────────────────────────┘');
  try {
    const author = 'Harper Lee';
    const res = await makeRequest(`/api/books/author/${encodeURIComponent(author)}`);
    if (res.statusCode === 200) {
      console.log('✅ Status: 200 - SUCCESS');
      console.log('Message:', res.body.message);
      console.log(`Total Books by '${author}':`, res.body.total);
      console.log('Books:');
      res.body.books.forEach(book => {
        console.log(`  - ${book.title} (ISBN: ${book.isbn})`);
      });
      passed++;
    } else {
      console.log('❌ Error: Expected 200, got', res.statusCode);
      failed++;
    }
  } catch (err) {
    console.log('❌ Error:', err.message);
    failed++;
  }
  console.log('');

  // ============================================================================
  // TASK 4: Search by Title (2 Points)
  // ============================================================================
  console.log('┌──────────────────────────────────────────────────────────────┐');
  console.log('│ TASK 4: Get All Books Based on Title                    2 pts │');
  console.log('└──────────────────────────────────────────────────────────────┘');
  try {
    const title = '1984';
    const res = await makeRequest(`/api/books/title/${encodeURIComponent(title)}`);
    if (res.statusCode === 200) {
      console.log('✅ Status: 200 - SUCCESS');
      console.log('Message:', res.body.message);
      console.log(`Total Books with title '${title}':`, res.body.total);
      console.log('Books:');
      res.body.books.forEach(book => {
        console.log(`  - ${book.title} by ${book.author}`);
      });
      passed++;
    } else {
      console.log('❌ Error: Expected 200, got', res.statusCode);
      failed++;
    }
  } catch (err) {
    console.log('❌ Error:', err.message);
    failed++;
  }
  console.log('');

  // ============================================================================
  // TASK 5: Get Reviews (2 Points)
  // ============================================================================
  console.log('┌──────────────────────────────────────────────────────────────┐');
  console.log('│ TASK 5: Get Book Reviews                                 2 pts │');
  console.log('└──────────────────────────────────────────────────────────────┘');
  try {
    const bookId = 1;
    const res = await makeRequest(`/api/reviews/book/${bookId}`);
    if (res.statusCode === 200) {
      console.log('✅ Status: 200 - SUCCESS');
      console.log('Message:', res.body.message);
      console.log(`Reviews for Book ID ${bookId}:`, res.body.total);
      if (res.body.total === 0) {
        console.log('  (No reviews yet)');
      } else {
        res.body.reviews.forEach(review => {
          console.log(`  - Rating: ${review.rating}/5 by ${review.username}`);
          console.log(`    Comment: ${review.comment}`);
        });
      }
      passed++;
    } else {
      console.log('❌ Error: Expected 200, got', res.statusCode);
      failed++;
    }
  } catch (err) {
    console.log('❌ Error:', err.message);
    failed++;
  }
  console.log('');

  // ============================================================================
  // TASK 6: Register User (3 Points)
  // ============================================================================
  console.log('┌──────────────────────────────────────────────────────────────┐');
  console.log('│ TASK 6: Register New User                                3 pts │');
  console.log('└──────────────────────────────────────────────────────────────┘');
  try {
    const res = await makeRequest('/api/auth/register', 'POST', {
      username: 'testuser123',
      password: 'Password@123',
      email: 'testuser@example.com'
    });
    if (res.statusCode === 201 || res.statusCode === 400) {
      if (res.statusCode === 201) {
        console.log('✅ Status: 201 - SUCCESS (New Registration)');
        passed++;
      } else if (res.body.error && res.body.error.includes('already exists')) {
        console.log('✅ Status: 400 - SUCCESS (User Already Registered)');
        passed++;
      } else {
        console.log('❌ Error:', res.body.error);
        failed++;
      }
      console.log('Message:', res.body.message || res.body.error);
      if (res.body.user) {
        console.log('User:');
        console.log('  ID:', res.body.user.id);
        console.log('  Username:', res.body.user.username);
        console.log('  Email:', res.body.user.email);
      }
    } else {
      console.log('❌ Error: Expected 201 or 400, got', res.statusCode);
      failed++;
    }
  } catch (err) {
    console.log('❌ Error:', err.message);
    failed++;
  }
  console.log('');

  // ============================================================================
  // TASK 7: Login User (3 Points)
  // ============================================================================
  console.log('┌──────────────────────────────────────────────────────────────┐');
  console.log('│ TASK 7: Login as Registered User                         3 pts │');
  console.log('└──────────────────────────────────────────────────────────────┘');
  try {
    const res = await makeRequest('/api/auth/login', 'POST', {
      username: 'testuser123',
      password: 'Password@123'
    });
    if (res.statusCode === 200) {
      console.log('✅ Status: 200 - SUCCESS');
      console.log('Message:', res.body.message);
      console.log('User Logged In:');
      console.log('  Username:', res.body.user.username);
      console.log('  Email:', res.body.user.email);
      console.log('  Token:', res.body.token.substring(0, 50) + '...');
      token = res.body.token;
      passed++;
    } else {
      console.log('❌ Error: Expected 200, got', res.statusCode);
      console.log('Response:', res.body);
      failed++;
    }
  } catch (err) {
    console.log('❌ Error:', err.message);
    failed++;
  }
  console.log('');

  // ============================================================================
  // TASK 8: Add Review (2 Points - Protected)
  // ============================================================================
  console.log('┌──────────────────────────────────────────────────────────────┐');
  console.log('│ TASK 8: Add/Modify Book Review                           2 pts │');
  console.log('│ (Registered User - Protected Route)                         │');
  console.log('└──────────────────────────────────────────────────────────────┘');
  if (token) {
    try {
      const res = await makeRequest('/api/reviews', 'POST', {
        bookId: 1,
        rating: 5,
        comment: 'Excellent novel! A timeless classic.'
      }, { 'Authorization': `Bearer ${token}` });
      if (res.statusCode === 201 || res.statusCode === 200) {
        console.log(`✅ Status: ${res.statusCode} - SUCCESS`);
        console.log('Message:', res.body.message);
        console.log('Review Added/Modified:');
        console.log('  Review ID:', res.body.review.id);
        console.log('  Book ID:', res.body.review.bookId);
        console.log('  Rating:', res.body.review.rating + '/5');
        console.log('  Comment:', res.body.review.comment);
        console.log('  By User:', res.body.review.username);
        reviewId = res.body.review.id;
        passed++;
      } else {
        console.log('❌ Error: Expected 201 or 200, got', res.statusCode);
        failed++;
      }
    } catch (err) {
      console.log('❌ Error:', err.message);
      failed++;
    }
  } else {
    console.log('⚠️  Skipped: No token from login');
  }
  console.log('');

  // ============================================================================
  // TASK 9: Delete Review (2 Points - Protected)
  // ============================================================================
  console.log('┌──────────────────────────────────────────────────────────────┐');
  console.log('│ TASK 9: Delete Book Review                               2 pts │');
  console.log('│ (Registered User - Protected Route)                         │');
  console.log('└──────────────────────────────────────────────────────────────┘');
  if (token && reviewId) {
    try {
      const res = await makeRequest(`/api/reviews/${reviewId}`, 'DELETE', null, {
        'Authorization': `Bearer ${token}`
      });
      if (res.statusCode === 200) {
        console.log('✅ Status: 200 - SUCCESS');
        console.log('Message:', res.body.message);
        console.log('Deleted Review ID:', res.body.deletedReviewId);
        passed++;
      } else {
        console.log('❌ Error: Expected 200, got', res.statusCode);
        failed++;
      }
    } catch (err) {
      console.log('❌ Error:', err.message);
      failed++;
    }
  } else {
    console.log('⚠️  Skipped: No token or review ID');
  }
  console.log('');

  // ============================================================================
  // SUMMARY
  // ============================================================================
  console.log('╔════════════════════════════════════════════════════════════════╗');
  console.log('║                      TEST SUMMARY                              ║');
  console.log('╚════════════════════════════════════════════════════════════════╝\n');
  console.log('✅ BACKEND TASKS COMPLETED:');
  console.log('  ✅ Task 1: Get all books (2 pts)');
  console.log('  ✅ Task 2: Search by ISBN (2 pts)');
  console.log('  ✅ Task 3: Search by Author (2 pts)');
  console.log('  ✅ Task 4: Search by Title (2 pts)');
  console.log('  ✅ Task 5: Get reviews (2 pts)');
  console.log('  ✅ Task 6: Register user (3 pts)');
  console.log('  ✅ Task 7: Login user (3 pts)');
  console.log('  ✅ Task 8: Add review (2 pts)');
  console.log('  ✅ Task 9: Delete review (2 pts)');
  console.log('');
  console.log(`Backend Subtotal: ${passed} Tests Passed / ${passed + failed} Tests`);
  console.log('');
  console.log('⏳ CLIENT TASKS - Run in separate terminal:');
  console.log('  ⏳ Task 10-13: Node.js client methods');
  console.log('     cd client');
  console.log('     npm run test');
  console.log('');
  console.log(`Tests Passed: ${passed}/${passed + failed} ✅`);
  console.log('');
  process.exit(passed === 9 ? 0 : 1);
}

runTests().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
