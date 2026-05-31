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

### Environment variables

Copy `backend/.env.example` to `backend/.env` and update values as needed.

Required backend variables:

- `PORT` - backend listening port (default `5000`)
- `MONGO_URI` - MongoDB connection string
- `REDIS_URL` - optional Redis URL for caching
- `API_KEY` - API key required for write operations (`POST`, `PUT`, `DELETE`) on `/api/events`
- `FRONTEND_ORIGINS` - comma-separated allowed origins for Socket.IO in production

For a deployed frontend on Vercel and backend on Render, set `FRONTEND_ORIGINS` to include:

```env
FRONTEND_ORIGINS=https://radar180.vercel.app,https://radar-y8qg.onrender.com
```

Then add these Vite variables to your Vercel frontend deployment:

- `VITE_API_URL=https://radar-y8qg.onrender.com/api`
- `VITE_SOCKET_URL=https://radar-y8qg.onrender.com`

### IoT event payload

Your IoT device should POST JSON to:

- `http://localhost:5000/api/events`

Required request body:

```json
{
  "zone": 1,
  "risk": "HIGH",
  "message": "Person detected near sensor A"
}
```

Use the header:

- `x-api-key: YOUR_API_KEY`

If `API_KEY` is not set in `.env`, write routes are not protected by API key.

## Docker deployment

For local development:

```bash
docker compose up --build
```

This starts:

- `backend` on port `5000`
- `frontend` on port `4173`

For production-like deployment with reverse proxy routing:

```bash
docker compose -f docker-compose.prod.yml up --build
```

This starts:

- `proxy` on port `80`
- `backend` internal on port `5000`
- `frontend` internal on port `80`

The proxy forwards:

- `/api/` and `/socket.io/` to the backend
- `/` to the built frontend

### TLS / HTTPS

The production compose file does not configure certificates by default.
If you want HTTPS, add a TLS-enabled Nginx config and mount certificate files into the `proxy` service.
For example, use `ssl_certificate` and `ssl_certificate_key` in an Nginx server block, or place certs under `/etc/nginx/ssl`.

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
