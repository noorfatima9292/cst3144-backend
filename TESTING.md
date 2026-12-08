# Backend Testing Documentation

The backend was tested locally using Postman and the frontend application.

## API Tests

| Method | Endpoint | Test |
|---|---|---|
| GET | `/lessons` | Retrieve all lessons |
| GET | `/lessons/search?q=` | Search lessons |
| GET | `/teachers` | Retrieve teachers |
| GET | `/lessons/teacher/:name` | Retrieve lessons by teacher |
| GET | `/enrolment/:lessonid` | Retrieve lesson enrolment |
| POST | `/orders` | Create a booking |
| PUT | `/lessons/:id` | Update lesson information |

## Additional Tests

- Checked that lesson images are returned successfully.
- Checked that a missing image returns a 404 response.
- Checked that invalid booking details are rejected.
- Checked that lesson spaces are updated after bookings.
- Checked that the backend request logger records requests.

## Testing Tools

- Postman
- MongoDB Atlas
- MongoDB Compass
- Web browser