# Backend Deployment Documentation

## Hosting Platform

The backend is intended to be deployed using Render.

## Deployment Requirements

- A GitHub repository containing the backend project.
- A MongoDB Atlas database.
- Environment variables configured in Render.

## Environment Variables

Configure the following variables in Render:

- `MONGODB_URI`
- `DB_NAME`

Render provides the `PORT` environment variable for the running service.

## Backend API

After deployment, the `/lessons` endpoint can be used to check that the backend API is responding.

## Deployment Status

The live Render URL will be added after deployment.