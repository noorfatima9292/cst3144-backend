# Backend Features

## Lesson Management

- Retrieves all lessons from MongoDB Atlas.
- Searches lessons by topic, location, price and available spaces.
- Retrieves lessons associated with a selected teacher.
- Updates lesson information through the PUT endpoint.

## Teacher Management

- Retrieves teacher records from the database.
- Uses teacher IDs to associate teachers with lessons.

## Booking Management

- Accepts customer booking details.
- Validates booking information.
- Stores orders in the MongoDB `order` collection.
- Updates lesson spaces when bookings are processed.
- Provides lesson enrolment information.

## Supporting Features

- Request logging middleware.
- Static lesson image delivery.
- JSON request handling.
- CORS configuration.
- MongoDB Atlas connection using the native Node.js driver.