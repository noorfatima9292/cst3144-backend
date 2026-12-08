# Backend API Documentation

## 1. Get All Lessons

**Method:** GET

**Endpoint:** `/lessons`

Retrieves all lessons stored in the MongoDB database.

## 2. Search Lessons

**Method:** GET

**Endpoint:** `/lessons/search?q=search-term`

Searches lessons by topic, location, price and available spaces.

## 3. Get Teachers

**Method:** GET

**Endpoint:** `/teachers`

Retrieves the available teacher records.

## 4. Get Lessons by Teacher

**Method:** GET

**Endpoint:** `/lessons/teacher/:name`

Retrieves lessons associated with the specified teacher.

## 5. Get Lesson Enrolment

**Method:** GET

**Endpoint:** `/enrolment/:lessonid`

Returns the number of spaces purchased for the specified lesson.

## 6. Create an Order

**Method:** POST

**Endpoint:** `/orders`

Creates a booking order using customer details and the selected lessons.

## 7. Update a Lesson

**Method:** PUT

**Endpoint:** `/lessons/:id`

Updates information for a lesson, including its available spaces.