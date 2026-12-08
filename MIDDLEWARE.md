# Backend Middleware Documentation

## Request Logger

The backend includes logging middleware that records the HTTP method and request URL for incoming requests in the server console.

## JSON Middleware

Express JSON middleware processes JSON request bodies sent to the backend.

## CORS Middleware

CORS configuration allows the frontend to communicate with the backend.

It specifies the permitted HTTP methods and the `Content-Type` request header.

## Static Image Middleware

The backend serves lesson images from the `public/images` folder.

If an image cannot be found, the server returns a 404 response.