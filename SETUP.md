# Setup Instructions

## Prerequisites
- Node.js (v14 or higher)
- npm or yarn

## Installation

### 1. Backend Setup
```bash
cd backend
npm install
```

### 2. Client Setup
```bash
cd client
npm install
```

## Running the Application

### Start Backend Server
Open a terminal and run:
```bash
cd backend
npm start
```

You should see:
```
Server is running on port 5000
```

### Run Client Tests
Open another terminal and run:
```bash
cd client
npm run test
```

## Manual API Testing

### Using PowerShell
```powershell
# Get all books
$response = Invoke-WebRequest -Uri "http://localhost:5000/api/books"
$response.Content | ConvertFrom-Json

# Search by ISBN
Invoke-WebRequest -Uri "http://localhost:5000/api/books/isbn/978-0-7432-7356-5" | ForEach-Object {$_.Content | ConvertFrom-Json}

# Search by Author
Invoke-WebRequest -Uri "http://localhost:5000/api/books/author/Harper%20Lee" | ForEach-Object {$_.Content | ConvertFrom-Json}

# Search by Title
Invoke-WebRequest -Uri "http://localhost:5000/api/books/title/1984" | ForEach-Object {$_.Content | ConvertFrom-Json}

# Register User
$body = @{
    username = "testuser"
    password = "password123"
    email = "test@example.com"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/auth/register" `
  -Method Post `
  -ContentType "application/json" `
  -Body $body | ForEach-Object {$_.Content | ConvertFrom-Json}

# Login
$body = @{
    username = "testuser"
    password = "password123"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/auth/login" `
  -Method Post `
  -ContentType "application/json" `
  -Body $body | ForEach-Object {$_.Content | ConvertFrom-Json}
```

## Project Completion Checklist

### Backend API (18 points)

**General Users:**
- [ ] Task 1: Get book list - `GET /api/books`
- [ ] Task 2: Search by ISBN - `GET /api/books/isbn/:isbn`
- [ ] Task 3: Search by Author - `GET /api/books/author/:author`
- [ ] Task 4: Search by Title - `GET /api/books/title/:title`
- [ ] Task 5: Get reviews - `GET /api/reviews/book/:bookId`
- [ ] Task 6: Register user - `POST /api/auth/register`
- [ ] Task 7: Login - `POST /api/auth/login`

**Registered Users:**
- [ ] Task 8: Add/Modify review - `POST /api/reviews` (protected)
- [ ] Task 9: Delete review - `DELETE /api/reviews/:reviewId` (protected)

### Client Methods (8 points)

- [ ] Task 10: Get all books (async callback)
- [ ] Task 11: Search by ISBN (promises)
- [ ] Task 12: Search by Author (async/await)
- [ ] Task 13: Search by Title (async/await)

### Submission (2 points)

- [ ] Task 14: Push to GitHub and submit link

## Environment Configuration

### Backend .env file (backend/.env)
```
PORT=5000
JWT_SECRET=your_secret_key_here_change_in_production
```

## Troubleshooting

### Port 5000 already in use
Edit `backend/.env` and change the PORT value:
```
PORT=3000
```

### Dependencies not installing
Delete `node_modules` and `package-lock.json`, then run `npm install` again:
```bash
rm -r node_modules package-lock.json
npm install
```

### Module not found errors
Make sure you're in the correct directory:
- Backend: `cd backend` then `npm install`
- Client: `cd client` then `npm install`

### Token errors when testing reviews
Make sure to:
1. Register a user
2. Login and get a token
3. Use that token in the Authorization header

## Available Methods in Client (index.js)

```javascript
// Get all books - using async callback
getAllBooksAsync(callback)

// Search by ISBN - using Promises
searchByISBN(isbn)

// Search by Author - using async/await
searchByAuthor(author)

// Search by Title - using async/await
searchByTitle(title)

// Additional helper methods
registerUser(username, password, email)
loginUser(username, password)
getReviews(bookId)
addReview(token, bookId, rating, comment)
deleteReview(token, reviewId)
```

## Example Usage

See `client/test.js` for a complete working example of all methods.

---

**For detailed information, see README.md**
