# MongoDB Database Documentation

## Database

The application uses MongoDB Atlas to store lesson, order and teacher information.

**Database name:** `cst3144`

## Collections

### 1. lesson

Stores the available lesson records.

Lesson information includes:
- Lesson topic
- Location
- Price
- Available spaces
- Teacher IDs

### 2. order

Stores customer booking information.

Order information includes:
- Customer name
- Phone number
- Email
- Special requirements
- Booked lessons
- Number of spaces purchased

### 3. teacher

Stores teacher records.

Teacher information includes:
- First name
- Last name

Lessons are associated with teachers through their teacher IDs.

## Database Connection

The backend connects to MongoDB Atlas using the MongoDB Native Node.js Driver.

Connection settings are stored in the backend `.env` file and are not committed to GitHub.