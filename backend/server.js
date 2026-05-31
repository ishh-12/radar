const express = require('express');
const cors = require('cors');
require('dotenv').config();
const http = require("http");
const { Server } = require("socket.io");
const connectDB = require('./config/db');
const eventRoutes = require("./routes/eventRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const { connectRedis } = require("./config/redis");

const app = express();
const server = http.createServer(app);

const DEFAULT_FRONTEND_ORIGINS = 'http://localhost:5173,http://127.0.0.1:5173,https://radar180.vercel.app,https://radar-y8qg.onrender.com';
const FRONTEND_ORIGINS = (process.env.FRONTEND_ORIGINS || DEFAULT_FRONTEND_ORIGINS)
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

const ioCors = process.env.NODE_ENV === 'production'
  ? { origin: FRONTEND_ORIGINS, methods: ['GET', 'POST'] }
  : { origin: true, methods: ['GET', 'POST'] };

console.log('Socket.IO allowed origins:', FRONTEND_ORIGINS);

const io = new Server(server, {
  cors: ioCors,
  // Match the client-side Socket.IO path
  path: '/socket.io',
  // allow both polling and websocket transports for robustness
  transports: ['polling', 'websocket'],
});


// Middleware
app.use(cors());
app.use(express.json());

// Connect to database
connectDB();
connectRedis();

// Routes
app.use('/api/events', require('./routes/eventRoutes'));

app.use("/api/analytics", analyticsRoutes);

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ message: 'Server is running' });
});

io.on("connection", (socket) => {
  console.log("A client connected:", socket.id, "origin:", socket.handshake.headers.origin);

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

// Log lower-level engine connection errors for debugging handshake/CORS issues
if (io && io.engine && typeof io.engine.on === 'function') {
  io.engine.on('connection_error', (err) => {
    console.error('Engine connection error:', err);
  });
}

app.set("io", io);

const DEFAULT_PORT = 5000;
const requestedPort = parseInt(process.env.PORT, 10) || DEFAULT_PORT;
const MAX_PORT_ATTEMPTS = 10;
let activePort = requestedPort;

const startServer = (port, attempt = 0) => {
  server.removeAllListeners("error");
  server.once("error", (error) => {
    if (error.code === "EADDRINUSE") {
      if (attempt < MAX_PORT_ATTEMPTS) {
        const fallbackPort = port + 1;
        console.warn(`Port ${port} is already in use. Trying fallback port ${fallbackPort}...`);
        activePort = fallbackPort;
        startServer(fallbackPort, attempt + 1);
        return;
      }

      console.error(`Ports ${requestedPort}-${port} are unavailable. Please stop the process using one of them or set a different PORT.`);
      process.exit(1);
    }

    console.error("Server error:", error);
    process.exit(1);
  });

  server.listen(port, () => {
    activePort = port;
    console.log(`Server running on port ${port}`);
  });
};

startServer(requestedPort);

if (!process.env.API_KEY) {
  console.warn('Warning: API_KEY is not set. POST/PUT/DELETE on /api/events will be unprotected. Set API_KEY in backend/.env to enable write authentication.');
}

// Graceful shutdown and error handling to avoid port conflicts on restarts
const shutdown = (signal) => {
  console.log(`Received ${signal} - shutting down server...`);
  // Stop accepting new connections
  try {
    server.close(() => {
      try {
        if (io && typeof io.close === 'function') io.close();
      } catch (e) {
        // ignore
      }
      console.log('Server closed gracefully.');
      if (signal === 'SIGUSR2') {
        // nodemon restart signal on Unix; re-emit to allow restart
        process.kill(process.pid, 'SIGUSR2');
      } else {
        process.exit(0);
      }
    });

    // Force exit if connections don't close in time
    setTimeout(() => {
      console.error('Forcing shutdown due to timeout.');
      process.exit(1);
    }, 10000).unref();
  } catch (err) {
    console.error('Error during shutdown:', err);
    process.exit(1);
  }
};

process.once('SIGINT', () => shutdown('SIGINT'));
process.once('SIGTERM', () => shutdown('SIGTERM'));
// nodemon uses SIGUSR2 to restart
process.once('SIGUSR2', () => shutdown('SIGUSR2'));

process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled rejection:', reason);
  process.exit(1);
});
