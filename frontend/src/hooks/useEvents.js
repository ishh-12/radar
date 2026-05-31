import { useEffect, useState } from "react";
import { eventApi } from "../services/api.js";
import { socket } from "../services/socket.js";

export function useEvents({ live = false } = {}) {
  const [events, setEvents] = useState([]);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    eventApi
      .getEvents()
      .then((result) => {
        if (mounted) setEvents(result.data || []);
      })
      .catch((err) => {
        if (mounted) setError(err.message);
      });

    if (!live) {
      return () => {
        mounted = false;
      };
    }

    const handleConnect = () => setConnected(true);
    const handleDisconnect = () => setConnected(false);
    const handleNewEvent = (event) => {
      setEvents((current) => [event, ...current.filter((item) => item._id !== event._id)]);
    };

    // Ensure fresh listener registrations after reconnections
    socket.off("connect", handleConnect);
    socket.off("disconnect", handleDisconnect);
    socket.off("newEvent", handleNewEvent);

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("newEvent", handleNewEvent);

    // Helpful signals when connection fails in production
    socket.on("connect_error", (err) => setError(err?.message || "Socket connect_error"));

    socket.connect();


    return () => {
      mounted = false;
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("newEvent", handleNewEvent);
      socket.disconnect();
    };

  }, [live]);

  return { events, setEvents, connected, error, setError };
}
