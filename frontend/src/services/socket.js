import { io } from "socket.io-client";

const API_URL = import.meta.env.VITE_API_URL || "";
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || API_URL.replace(/\/api\/?$/, "");

export const socket = io(SOCKET_URL || undefined, {
  autoConnect: false,
  transports: ["websocket", "polling"],
  withCredentials: false,
  reconnection: true,
  reconnectionAttempts: 10,
  reconnectionDelay: 500,
  path: '/socket.io',
});
