# 🚀 START HERE - Quick Start Guide

## 📋 2-Minute Setup

### What You'll Get
✅ 9 API Endpoints (Tasks 1-9)
✅ 4 Client Methods (Tasks 10-13)
✅ JWT Authentication
✅ Complete Test Suite

## Installation & Setup

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 2: Install Client Dependencies
```bash
cd client
npm install
```

## Running the Project

### Terminal 1: Start Backend Server
```bash
cd backend
npm start
```
Expected output: `Server is running on port 5000`

### Terminal 2: Run Client Tests
```bash
cd client
npm run test
```

## Project Scoring Breakdown

### Backend API Endpoints (18 Points Total)

**General Users (12 Points):**
✅ Task 1: `GET /api/books` - Get all books (2 pts)
✅ Task 2: `GET /api/books/isbn/:isbn` - Search by ISBN (2 pts)
✅ Task 3: `GET /api/books/author/:author` - Search by Author (2 pts)
✅ Task 4: `GET /api/books/title/:title` - Search by Title (2 pts)
✅ Task 5: `GET /api/reviews/book/:bookId` - Get Reviews (2 pts)
✅ Task 6: `POST /api/auth/register` - Register User (3 pts)
✅ Task 7: `POST /api/auth/login` - Login User (3 pts)

**Registered Users (4 Points):**
✅ Task 8: `POST /api/reviews` - Add/Modify Review (2 pts) [Protected Route]
✅ Task 9: `DELETE /api/reviews/:reviewId` - Delete Review (2 pts) [Protected Route]

### Node.js Client Methods (8 Points Total)

✅ Task 10: `getAllBooksAsync()` - Using async callback (2 pts)
✅ Task 11: `searchByISBN()` - Using Promises (2 pts)
✅ Task 12: `searchByAuthor()` - Using async/await (2 pts)
✅ Task 13: `searchByTitle()` - Using async/await (2 pts)

### Submission (2 Points)
⬜ Task 14: Push to GitHub and submit repository link (2 pts)

## Key Features Implemented

✅ Express.js REST API with 9 endpoints
✅ JWT Authentication (registration & login)
✅ Protected routes for authenticated users only
✅ Password hashing with bcryptjs
✅ In-memory database with sample books
✅ Review management system
✅ Node.js client with multiple async patterns:
  - Async/await with callbacks
  - Promise-based calls
  - Error handling
✅ Axios HTTP client for API requests
✅ CORS enabled for cross-origin requests

## Testing the API

### Using the Client Test Script
```bash
cd client
npm run test
```

This runs all 4 client methods and tests:
- Getting all books
- Searching by ISBN
- Searching by Author
- Searching by Title
- User registration
- User login
- Review operations

### Manual Testing with cURL

**Get all books:**
```bash
curl http://localhost:5000/api/books
```

**Register user:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123","email":"test@example.com"}'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123"}'
```

## File Structure

```
express/
├── .github/
│   └── copilot-instructions.md
├── backend/
│   ├── middleware/
│   │   └── auth.js                    # JWT verification middleware
│   ├── routes/
│   │   ├── auth.js                    # Tasks 6, 7
│   │   ├── books.js                   # Tasks 1, 2, 3, 4
│   │   └── reviews.js                 # Tasks 5, 8, 9
│   ├── .env                           # Environment variables
│   ├── package.json
│   ├── server.js                      # Main server file
│   └── node_modules/
├── client/
│   ├── index.js                       # Tasks 10, 11, 12, 13 (Client methods)
│   ├── test.js                        # Client test script
│   ├── package.json
│   └── node_modules/
├── .gitignore
├── README.md
└── QUICKSTART.md                      # This file
```

## Technologies Used

- **Backend**: Node.js, Express.js 4.18+
- **Client**: Node.js, Axios 1.3+
- **Authentication**: JWT (jsonwebtoken), bcryptjs
- **Utilities**: CORS, dotenv

## Database

Currently uses in-memory storage:
- 5 pre-loaded books
- Users stored in memory
- Reviews stored in memory
- Data resets on server restart

For production, integrate MongoDB or PostgreSQL.

## Common Issues

**Port Already in Use:**
Change the PORT in `backend/.env`

**Module Not Found:**
Ensure you ran `npm install` in both backend and client directories

**CORS Errors:**
Backend CORS is enabled for all origins. If issues persist, check that the backend is running on port 5000

## Next Steps

1. ✅ Complete and test all endpoints
2. ✅ Run the client test script
3. ✅ Fix any vulnerabilities: `cd backend && npm audit fix`
4. 🔄 Create a GitHub repository
5. 🔄 Push the code
6. 🔄 Submit the GitHub link for Task 14

## Notes

- All data is temporary (in-memory)
- JWT tokens expire after 24 hours
- Passwords must be at least 6 characters
- Review ratings must be between 1-5
- Protected routes require Bearer token in Authorization header

---

**Total Points Available: 30 (28 implementation + 2 submission)**
