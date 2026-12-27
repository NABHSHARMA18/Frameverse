# Frameverse 🎬

**Stories Worth Getting Lost In.**

Frameverse is a movie discovery and community review platform built with the MERN stack.

## Features
- Browse a curated movie catalogue.
- Search by film title or director and filter by genre.
- Open film details and read community reviews.
- Publish a review with a 1–5 star rating.
- Save and remove films from a personal watchlist.
- Responsive, cinematic dark interface.

## Tech stack
- **Frontend:** React, Vite, CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas, Mongoose

## Run locally

You need Node.js 20 or later and a MongoDB Atlas database.

### 1. Configure the backend
```bash
cd server
npm install
```
Copy `server/.env.example` to `server/.env` and set your own MongoDB connection string:
```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/frameverse
CLIENT_URL=http://localhost:5173
```
Start the API:
```bash
npm run dev
```

### 2. Configure the frontend
Open a second terminal:
```bash
cd client
npm install
```
Copy `client/.env.example` to `client/.env`. For local development it can stay:
```env
VITE_API_URL=http://localhost:5000
```
Start React:
```bash
npm run dev
```

Open http://localhost:5173. API health check: http://localhost:5000/api/health.

## Environment variables

| Variable | Where | Purpose |
|---|---|---|
| `MONGODB_URI` | Backend | MongoDB Atlas connection string |
| `PORT` | Backend | API port (default 5000) |
| `CLIENT_URL` | Backend | Frontend origin allowed by CORS |
| `VITE_API_URL` | Frontend | Public backend API URL |

Never commit real passwords, tokens, or `.env` files. Only the example files belong in GitHub.

## Deployment

1. Deploy the `server` folder as a Node web service. Use `npm install` as the build command and `npm start` as the start command. Set its root directory to `server`.
2. Add `MONGODB_URI` and the deployed frontend origin as `CLIENT_URL` in the backend host's environment settings.
3. Deploy the `client` folder as a static Vite site. Set root directory to `client`, build command to `npm install && npm run build`, and output directory to `dist`.
4. Set `VITE_API_URL` to the deployed backend URL in the frontend host, then redeploy.
5. Replace the placeholder below with the public frontend URL after confirming the deployed app works.

**Live Demo:** Deployment pending.

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/movies` | List/search/filter movies |
| GET | `/api/movies/:id` | Movie details |
| GET | `/api/reviews/:movieId` | Reviews for a movie |
| POST | `/api/reviews` | Publish a review |
| GET | `/api/watchlist/:user` | Get a user's watchlist |
| POST | `/api/watchlist` | Add a movie |
| DELETE | `/api/watchlist` | Remove a movie |

## Project structure

```
Frameverse/
├── .github/workflows/ci.yml
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   └── package.json
├── server/
│   ├── src/
│   │   ├── data/
│   │   ├── models/
│   │   ├── routes/
│   │   └── index.js
│   └── package.json
├── package.json
└── README.md
```

## Author
Nabh Sharma
