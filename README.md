# Book Shop API Project

A complete Book Shop API with user authentication, book management, and reviews system. Built with Express.js backend and Node.js client using Axios.

## Project Structure

```
.
├── backend/
│   ├── routes/
│   │   ├── auth.js          # User registration and login
│   │   ├── books.js         # Book listing and search endpoints
│   │   └── reviews.js       # Book reviews management
│   ├── middleware/
│   │   └── auth.js          # JWT authentication middleware
│   ├── server.js            # Express server setup
│   ├── package.json         # Backend dependencies
│   └── .env                 # Environment variables
│
└── client/
    ├── index.js             # Client API wrapper with Axios
    ├── test.js              # Test script
    └── package.json         # Client dependencies
```

## Tasks Implementation

### Backend API Tasks (18 Points)

#### General Users (12 Points):
- **Task 1**: Get book list available in shop (2 pts) - `GET /api/books`
- **Task 2**: Get books by ISBN (2 pts) - `GET /api/books/isbn/:isbn`
- **Task 3**: Get books by Author (2 pts) - `GET /api/books/author/:author`
- **Task 4**: Get books by Title (2 pts) - `GET /api/books/title/:title`
- **Task 5**: Get book reviews (2 pts) - `GET /api/reviews/book/:bookId`
- **Task 6**: Register new user (3 pts) - `POST /api/auth/register`
- **Task 7**: Login as registered user (3 pts) - `POST /api/auth/login`

#### Registered Users (4 Points):
- **Task 8**: Add/Modify book review (2 pts) - `POST /api/reviews` (requires auth)
- **Task 9**: Delete book review (2 pts) - `DELETE /api/reviews/:reviewId` (requires auth)

### Node.js Client Tasks (8 Points)

- **Task 10**: Get all books using async callback (2 pts)
- **Task 11**: Search by ISBN using Promises (2 pts)
- **Task 12**: Search by Author using async/await (2 pts)
- **Task 13**: Search by Title using async/await (2 pts)

### Submission (2 Points):
- **Task 14**: GitHub repository with complete code (2 pts)

## Installation

### Backend Setup
```bash
cd backend
npm install
```

### Client Setup
```bash
cd client
npm install
```

## Running the Project

### Start Backend Server
```bash
cd backend
npm start
# Or for development with auto-reload:
npm run dev
```

Server will run on `http://localhost:5000`

### Run Client Tests
```bash
cd client
npm start
# Or run tests:
npm run test
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token

### Books
- `GET /api/books` - Get all books
- `GET /api/books/isbn/:isbn` - Search by ISBN
- `GET /api/books/author/:author` - Search by author
- `GET /api/books/title/:title` - Search by title

### Reviews
- `GET /api/reviews/book/:bookId` - Get reviews for a book
- `POST /api/reviews` - Add/modify review (requires authentication)
- `DELETE /api/reviews/:reviewId` - Delete review (requires authentication)

## Sample Database

The API comes with pre-loaded books:
1. The Great Gatsby - F. Scott Fitzgerald
2. To Kill a Mockingbird - Harper Lee
3. 1984 - George Orwell
4. Pride and Prejudice - Jane Austen
5. The Catcher in the Rye - J.D. Salinger

## Authentication

The API uses JWT (JSON Web Tokens) for authentication:

1. Register a user via `POST /api/auth/register`
2. Login to get a token via `POST /api/auth/login`
3. Include token in headers: `Authorization: Bearer <token>`

## Technologies Used

- **Backend**: Node.js, Express.js
- **Client**: Node.js, Axios
- **Authentication**: JWT, bcryptjs
- **Middleware**: CORS

## Requirements

- Node.js >= 14.0.0
- npm or yarn

## Testing

Run the client test script to verify all endpoints:
```bash
cd client
npm run test
```

## Notes

- All data is stored in-memory and will be reset when the server restarts
- For production, use a proper database like MongoDB or PostgreSQL
- Change the JWT_SECRET in `.env` for production use
- All passwords are hashed using bcryptjs

## Author

Your Name

## License

ISC
