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

    socket.connect();
    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));
    socket.on("newEvent", (event) => {
      setEvents((current) => [event, ...current.filter((item) => item._id !== event._id)]);
    });

    return () => {
      mounted = false;
      socket.off("connect");
      socket.off("disconnect");
      socket.off("newEvent");
      socket.disconnect();
    };
  }, [live]);

  return { events, setEvents, connected, error, setError };
}
