# Backend Setup Guide

## Requirements

- Node.js
- npm
- MongoDB Atlas account

## Installation

Open the backend project folder in Terminal.

Install the required packages:

```bash
npm install
```

## Database Configuration

Create a `.env` file in the backend folder with:

```text
PORT=3000
MONGODB_URI=your_mongodb_connection_string
DB_NAME=cst3144
```

Replace the connection string placeholder with your own MongoDB Atlas connection string.

## Start the Server

Run:

```bash
node index.js
```

The backend connects to MongoDB Atlas and starts the Express server.