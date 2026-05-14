# DevConnect-Lite Backend

A mini backend for DevConnect-Lite, built with Node.js, Express, and Sequelize (SQLite).

## Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

## Installation

1. Clone the repository or navigate to the project directory:
   ```
   cd devconnect-lite
   ```

2. Install dependencies:
   ```
   npm install
   ```

## Environment Setup

Create a `.env` file in the root directory with the following variables:

```
PORT=3000
JWT_SECRET=your_secret_key_here
```

- `PORT`: The port number for the server (default: 3000)
- `JWT_SECRET`: A secret key for JWT token signing (use a strong, random string)

## Running the Application

### Development Mode
Run with nodemon for automatic restarts on file changes:
```
npm run dev
```

### Production Mode
```
npm start
```

The server will start on `http://localhost:PORT` (default: http://localhost:3000).

## API Endpoints

- **GET /**: Health check - returns `{ "status": "DevConnect-Lite running" }`
- **/auth**: Authentication routes (signup, login)
- **/projects**: Project management routes
- **/bids**: Bidding routes

## Database

The application uses SQLite as the database. The database file (`database.sqlite`) will be created automatically in the root directory when the app starts.

## Troubleshooting

- Ensure all dependencies are installed with `npm install`.
- Check that the `.env` file is properly configured.
- If the database connection fails, ensure the SQLite file has write permissions.