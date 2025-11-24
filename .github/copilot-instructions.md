# Copilot Instructions

## Book Shop API Project Setup

This project has been scaffolded with:
- Express.js backend with complete API endpoints
- Node.js client using Axios for API consumption
- JWT authentication for secure user management
- In-memory database for development/testing

## Project Structure
```
backend/     - Express.js API server
client/      - Node.js client application
README.md    - Project documentation
```

## Next Steps

1. **Install Dependencies**
   - Backend: `cd backend && npm install`
   - Client: `cd client && npm install`

2. **Start Backend Server**
   - `cd backend && npm start` (or `npm run dev` for development mode)

3. **Run Client Tests**
   - `cd client && npm run test`

## Tasks Completed

- [x] Backend API setup with 9 endpoints
- [x] Authentication system with registration and login
- [x] Book search functionality (ISBN, Author, Title)
- [x] Review management system
- [x] Node.js client with Axios
- [x] JWT middleware for protected routes
- [x] Error handling
- [x] Environment configuration

## Technologies

- Express.js
- JWT Authentication
- Axios
- bcryptjs
- CORS

## Database

Currently using in-memory storage. For production, implement:
- MongoDB/PostgreSQL
- Proper migrations
- Data persistence

## Scoring

- Backend Tasks: 18 points
- Client Tasks: 8 points
- Submission: 2 points
- **Total: 28 points** (Note: Project mentions 30 points total)
