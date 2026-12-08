# CST3144 – Lesson Booking Backend

## Project Description

This is the backend for the CST3144 Lesson Booking Application. It uses Node.js, Express.js and MongoDB Atlas to manage lesson information and customer bookings.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- MongoDB Native Node.js Driver
- JavaScript

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/lessons` | Retrieves all lessons |
| GET | `/lessons/search?q=` | Searches lessons |
| GET | `/teachers` | Retrieves teachers |
| GET | `/lessons/teacher/:name` | Retrieves lessons associated with a teacher |
| GET | `/enrolment/:lessonid` | Retrieves enrolment information for a lesson |
| POST | `/orders` | Creates a booking order |
| PUT | `/lessons/:id` | Updates lesson information |

## Additional Features

- MongoDB Atlas database connection.
- Request logging middleware.
- Static lesson image delivery.
- JSON request handling.
- CORS configuration.
- Input validation for booking orders.

## Project Setup

### Requirements

- Node.js and npm.
- MongoDB Atlas database.

### Installation

Run:

```bash
npm install
```

### Environment Variables

Create a `.env` file containing:

```text
PORT=3000
MONGODB_URI=your_mongodb_connection_string
DB_NAME=your_database_name
```

Do not upload your actual database credentials to GitHub.

### Run the Backend

```bash
node index.js
```

The backend runs on the configured port.

## GitHub Repository

https://github.com/noorfatima9292/cst3144-backend

## Deployment

The backend is deployed on Render.

- Render service: https://cst3144-m01088037.onrender.com
- Lessons API: https://cst3144-m01088037.onrender.com/lessons