# Architecture Diagram

The Radar system architecture is composed of the following layers:

- **Browser / UI**: React components running in the user browser
- **Frontend**: Vite app that calls backend APIs and listens for Socket.IO events
- **Backend**: Express server with API routes, Redis caching, MongoDB persistence, and Socket.IO
- **MongoDB**: stores radar events and alert data
- **Redis**: caches event list responses and improves API performance

## Diagram

```mermaid
flowchart LR
  Browser[Browser / React UI] -->|HTTP| Frontend[Vite Frontend]
  Frontend -->|REST API| Backend[Express Backend]
  Backend -->|MongoDB driver| MongoDB[(MongoDB)]
  Backend -->|Redis client| Redis[(Redis)]
  Backend -->|Socket.IO emit| Browser
  Browser -->|Socket.IO connect| Backend
```

## Data flow

1. UI requests event data from the backend via REST
2. Backend serves cached event results from Redis when possible
3. New events are stored in MongoDB
4. Backend clears Redis cache on event create/update/delete
5. Backend broadcasts `newEvent` via Socket.IO
6. Frontend updates live state immediately
