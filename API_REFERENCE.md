# 📖 Complete API Reference

## Base URL
```
http://localhost:5000/api
```

---

## 🔐 Authentication Routes

### Register New User
**Task 6 - 3 Points**

```
POST /api/auth/register
Content-Type: application/json

{
  "username": "testuser",
  "password": "password123",
  "email": "test@example.com"
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com"
  }
}
```

---

### Login User
**Task 7 - 3 Points**

```
POST /api/auth/login
Content-Type: application/json

{
  "username": "testuser",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com"
  }
}
```

---

## 📚 Book Routes

### Get All Books
**Task 1 - 2 Points**

```
GET /api/books
```

**Response (200):**
```json
{
  "message": "Book list retrieved successfully",
  "books": [
    {
      "id": 1,
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "isbn": "978-0-7432-7356-5",
      "price": 10.99
    },
    ...
  ],
  "total": 5
}
```

---

### Search by ISBN
**Task 2 - 2 Points**

```
GET /api/books/isbn/{isbn}
Example: GET /api/books/isbn/978-0-7432-7356-5
```

**Response (200):**
```json
{
  "message": "Book found",
  "book": {
    "id": 1,
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "isbn": "978-0-7432-7356-5",
    "price": 10.99
  }
}
```

**Response (404):**
```json
{
  "error": "Book not found"
}
```

---

### Search by Author
**Task 3 - 2 Points**

```
GET /api/books/author/{author}
Example: GET /api/books/author/Harper%20Lee
```

**Response (200):**
```json
{
  "message": "Books found",
  "books": [
    {
      "id": 2,
      "title": "To Kill a Mockingbird",
      "author": "Harper Lee",
      "isbn": "978-0-06-112008-4",
      "price": 12.99
    }
  ],
  "total": 1
}
```

---

### Search by Title
**Task 4 - 2 Points**

```
GET /api/books/title/{title}
Example: GET /api/books/title/1984
```

**Response (200):**
```json
{
  "message": "Books found",
  "books": [
    {
      "id": 3,
      "title": "1984",
      "author": "George Orwell",
      "isbn": "978-0-451-52493-2",
      "price": 13.99
    }
  ],
  "total": 1
}
```

---

## ⭐ Review Routes

### Get Reviews for a Book
**Task 5 - 2 Points**

```
GET /api/reviews/book/{bookId}
Example: GET /api/reviews/book/1
```

**Response (200):**
```json
{
  "message": "Reviews retrieved",
  "bookId": 1,
  "reviews": [
    {
      "id": 1,
      "bookId": 1,
      "userId": 1,
      "username": "testuser",
      "rating": 5,
      "comment": "Great book! Really enjoyed it.",
      "createdAt": "2024-11-24T...",
      "updatedAt": "2024-11-24T..."
    }
  ],
  "total": 1
}
```

---

### Add New Review (Protected)
**Task 8 - 2 Points**

```
POST /api/reviews
Authorization: Bearer {token}
Content-Type: application/json

{
  "bookId": 1,
  "rating": 5,
  "comment": "Great book! Really enjoyed it."
}
```

**Response (201):**
```json
{
  "message": "Review added successfully",
  "review": {
    "id": 1,
    "bookId": 1,
    "userId": 1,
    "username": "testuser",
    "rating": 5,
    "comment": "Great book! Really enjoyed it.",
    "createdAt": "2024-11-24T...",
    "updatedAt": "2024-11-24T..."
  }
}
```

---

### Modify Existing Review (Protected)
**Task 8 - 2 Points** (Same endpoint, different behavior)

```
POST /api/reviews
Authorization: Bearer {token}
Content-Type: application/json

{
  "bookId": 1,
  "rating": 4,
  "comment": "Good book, but not the best."
}
```

**Response (200):**
```json
{
  "message": "Review updated successfully",
  "review": {
    "id": 1,
    "bookId": 1,
    "userId": 1,
    "username": "testuser",
    "rating": 4,
    "comment": "Good book, but not the best.",
    "createdAt": "2024-11-24T...",
    "updatedAt": "2024-11-24T..."
  }
}
```

---

### Delete Review (Protected)
**Task 9 - 2 Points**

```
DELETE /api/reviews/{reviewId}
Authorization: Bearer {token}
Example: DELETE /api/reviews/1
```

**Response (200):**
```json
{
  "message": "Review deleted successfully",
  "deletedReviewId": 1
}
```

**Response (403) - Not Owner:**
```json
{
  "error": "You can only delete your own reviews"
}
```

---

## 🧪 Node.js Client Methods

### Task 10: Get All Books (Async Callback)
**2 Points**

```javascript
const { getAllBooksAsync } = require('./client/index.js');

getAllBooksAsync((error, data) => {
  if (error) {
    console.error('Error:', error.message);
  } else {
    console.log('Books:', data);
  }
});
```

---

### Task 11: Search by ISBN (Promises)
**2 Points**

```javascript
const { searchByISBN } = require('./client/index.js');

searchByISBN('978-0-7432-7356-5')
  .then(data => {
    console.log('Book found:', data);
  })
  .catch(error => {
    console.error('Error:', error.message);
  });
```

---

### Task 12: Search by Author (Async/Await)
**2 Points**

```javascript
const { searchByAuthor } = require('./client/index.js');

(async () => {
  try {
    const books = await searchByAuthor('Harper Lee');
    console.log('Books:', books);
  } catch (error) {
    console.error('Error:', error.message);
  }
})();
```

---

### Task 13: Search by Title (Async/Await)
**2 Points**

```javascript
const { searchByTitle } = require('./client/index.js');

(async () => {
  try {
    const books = await searchByTitle('1984');
    console.log('Books:', books);
  } catch (error) {
    console.error('Error:', error.message);
  }
})();
```

---

## 🔑 Authentication Token

All protected routes require the `Authorization` header:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

The token is obtained from the login response and is valid for 24 hours.

---

## 📊 Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Missing or invalid token |
| 403 | Forbidden - User doesn't have permission |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error |

---

## 🧪 Full Workflow Example

### PowerShell Script

```powershell
# 1. Get all books
Write-Host "=== Getting all books ===" -ForegroundColor Green
$books = Invoke-WebRequest -Uri "http://localhost:5000/api/books" `
  | ForEach-Object {$_.Content | ConvertFrom-Json}
$books | ConvertTo-Json

# 2. Search by ISBN
Write-Host "`n=== Searching by ISBN ===" -ForegroundColor Green
$book = Invoke-WebRequest -Uri "http://localhost:5000/api/books/isbn/978-0-7432-7356-5" `
  | ForEach-Object {$_.Content | ConvertFrom-Json}
$book | ConvertTo-Json

# 3. Register user
Write-Host "`n=== Registering user ===" -ForegroundColor Green
$registerBody = @{
    username = "testuser"
    password = "password123"
    email = "test@example.com"
} | ConvertTo-Json

$registerResponse = Invoke-WebRequest -Uri "http://localhost:5000/api/auth/register" `
  -Method Post `
  -ContentType "application/json" `
  -Body $registerBody `
  | ForEach-Object {$_.Content | ConvertFrom-Json}
$registerResponse | ConvertTo-Json

# 4. Login
Write-Host "`n=== Logging in ===" -ForegroundColor Green
$loginBody = @{
    username = "testuser"
    password = "password123"
} | ConvertTo-Json

$loginResponse = Invoke-WebRequest -Uri "http://localhost:5000/api/auth/login" `
  -Method Post `
  -ContentType "application/json" `
  -Body $loginBody `
  | ForEach-Object {$_.Content | ConvertFrom-Json}
$token = $loginResponse.token
Write-Host "Token: $token" -ForegroundColor Yellow

# 5. Add review (with authentication)
Write-Host "`n=== Adding review ===" -ForegroundColor Green
$reviewBody = @{
    bookId = 1
    rating = 5
    comment = "Excellent book!"
} | ConvertTo-Json

$headers = @{
    "Authorization" = "Bearer $token"
    "Content-Type" = "application/json"
}

$reviewResponse = Invoke-WebRequest -Uri "http://localhost:5000/api/reviews" `
  -Method Post `
  -Headers $headers `
  -Body $reviewBody `
  | ForEach-Object {$_.Content | ConvertFrom-Json}
$reviewResponse | ConvertTo-Json

Write-Host "`n=== All tests completed ===" -ForegroundColor Green
```

---

## 📝 Notes

- All timestamps are in ISO 8601 format
- All IDs are auto-incremented integers
- Ratings must be between 1 and 5
- Usernames and emails must be unique
- Passwords are hashed and never returned in responses
- Data persists only during the server session
