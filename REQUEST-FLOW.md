# Backend Request Flow

## 1. Frontend Request

The Vue.js frontend sends HTTP requests to the Express.js backend using `fetch`.

## 2. Request Processing

The backend receives the request and processes it through its middleware, including request logging and JSON handling.

## 3. Database Operations

The backend uses the MongoDB Native Node.js Driver to access the MongoDB Atlas database.

## 4. Response

The backend sends a JSON response to the frontend.

## 5. Booking Process

When a customer submits a booking:

1. The frontend sends customer and lesson details to the backend.
2. The backend validates the booking information.
3. The backend stores the order in MongoDB.
4. The lesson spaces are updated.
5. The backend returns a response to the frontend.
