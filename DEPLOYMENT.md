# Backend Deployment Documentation

## Hosting Platform
The backend is deployed using Render.

## Deployment Requirements
- A GitHub repository containing the backend project.
- A MongoDB Atlas database.
- Environment variables configured in Render.

## Environment Variables
The following environment variables are configured in Render:
- `MONGODB_URI`
- `DB_NAME`

Render provides the `PORT` environment variable for the running service.

## Live Backend URL
https://cst3144-m01088037.onrender.com

## Lessons API
https://cst3144-m01088037.onrender.com/lessons

The lessons endpoint returns lesson records from the MongoDB Atlas database.