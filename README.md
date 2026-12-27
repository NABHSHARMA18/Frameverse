# Frameverse 🎬

**Stories Worth Getting Lost In.**

Frameverse is a movie discovery and community review platform built with the MERN stack (MongoDB, Express, React, Node.js).

## Features
- Browse a curated movie collection.
- Search and filter movies by genre.
- Read and publish community reviews with ratings.
- Save movies to a personal watchlist.
- Responsive dark cinematic interface.
- MongoDB-backed reviews and watchlist.

## Tech Stack
- Frontend: React, Vite, CSS
- Backend: Node.js, Express
- Database: MongoDB with Mongoose

## Run locally

### 1. Backend
```bash
cd server
npm install
```
Create `server/.env` using `.env.example`, then start:
```bash
npm run dev
``

### 2. Frontend
In a second terminal:
```bash
cd client
npm install
npm run dev
``

Vite runs at http://localhost:5173. The API runs at http://localhost:5000.

## Environment variables

Backend (`server/.env`):
- `PORT` – API port (default 5000)
- `MONGODB_URI` – MongoDB connection string
- `CLIENT_URL` – deployed frontend URL for CORS

Frontend (`client/.env`):
- `VITE_API_URL` – backend base URL (default http://localhost:5000)

Never commit real credentials or environment files.

## Deployment
Deploy the backend as a Node web service and the frontend as a static Vite site. Configure the environment variables above in the hosting dashboards. Add the live frontend URL here after deployment.

**Live Demo:** _Deployment pending_

## Project Structure
```
Frameverse/
├── client/     # React + Vite frontend
└── server/     # Express API + MongoDB models
``

## Author
Nabh Sharma
