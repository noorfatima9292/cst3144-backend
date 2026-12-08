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

1. The frontend sends PUT requests to update the available spaces for the selected lessons.
2. The backend updates the lesson records in MongoDB.
3. The frontend sends a POST request containing the customer and lesson details.
4. The backend validates the booking information and stores the order in MongoDB.
5. The backend returns a response to the frontend.