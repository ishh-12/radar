# Radar

A full-stack radar alert system with live event updates, optional Redis caching, and optional Docker deployment.

## Architecture

```mermaid
flowchart LR
  Browser[Browser] -->|HTTP / UI| Frontend[React + Vite]
  Frontend -->|REST API| Backend[Express + Node.js]
  Backend -->|MongoDB| Database[(MongoDB)]
  Backend -->|Redis Cache| Redis[(Redis)]
  Backend -->|Socket.IO| Frontend
  Backend -->|Emit newEvent| Socket[Socket.IO]
  Frontend -->|Listen newEvent| Socket
```

### Summary

- **Frontend**: React + Vite + Socket.IO client
- **Backend**: Express + MongoDB + Socket.IO server with optional Redis caching
- **Live updates**: new events are emitted from backend and injected into frontend state
- **Deployment**: Docker Compose can run `backend` and `frontend` without Redis

## Files created for deployment

- `backend/Dockerfile`
- `backend/.dockerignore`
- `frontend/Dockerfile`
- `frontend/.dockerignore`
- `docker-compose.yml`

## Local development

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the browser at `http://localhost:5173`.

## Docker deployment

From the project root:

```bash
docker compose up --build
```

This starts:

- `backend` on port `5000`
- `frontend` on port `4173`

> Redis is optional and only required when `REDIS_URL` is configured.

## Live update testing

1. Open the UI at `http://localhost:5173`
2. Create a new event through the Alerts page or POST to `/api/events`
3. A `newEvent` socket message is broadcast and the live pages update automatically

## Notes

- `backend/config/redis.js` connects Redis using `REDIS_URL`
- `backend/server.js` starts Socket.IO and stores the instance on `app.set('io', io)`
- `backend/controllers/eventController.js` emits `newEvent` after creating an event
- `frontend/src/hooks/useEvents.js` connects the socket and updates state on `newEvent`

## Troubleshooting

If Docker is not installed, skip Docker and run the backend and frontend locally instead.

If Redis is unavailable locally, the backend will run without Redis caching when `REDIS_URL` is not set.
