import { useEffect, useState } from "react";
import EventCard from "../components/EventCard.jsx";
import EventForm from "../components/EventForm.jsx";
import { eventApi } from "../services/api.js";

export default function Alerts() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [risk, setRisk] = useState("");
  const [zone, setZone] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("latest");
  const limit = 10;

  useEffect(() => {
    fetchEvents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [risk, zone, search, page, sort]);

  async function fetchEvents() {
    try {
      setError("");

      const filters = {
        ...(risk ? { risk } : {}),
        ...(zone ? { zone } : {}),
        ...(search ? { search } : {}),
        page,
        limit,
        sort,
      };

      const result = await eventApi.getEvents(filters);
      setEvents(result.data || []);
    } catch (err) {
      setError(err.message);
    }
  }

  async function createEvent(event) {
    setLoading(true);
    setError("");
    try {
      const created = await eventApi.createEvent(event);
      setEvents((current) => [created, ...current.filter((item) => item._id !== created._id)]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function deleteEvent(id) {
    setError("");
    try {
      await eventApi.deleteEvent(id);
      setEvents((current) => current.filter((event) => event._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="page">
      <header className="pageHeader">
        <div>
          <p className="eyebrow">Alerts</p>
          <h1>Event Feed</h1>
        </div>
      </header>

      <section className="filtersRow">
        <input
          type="text"
          placeholder="Search message"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />

        <select
          value={risk}
          onChange={(e) => {
            setRisk(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Risks</option>
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>
        </select>

        <input
          type="number"
          placeholder="Zone"
          value={zone}
          onChange={(e) => {
            setZone(e.target.value);
            setPage(1);
          }}
        />

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="latest">Latest</option>
          <option value="oldest">Oldest</option>
        </select>
      </section>

      <EventForm onCreate={createEvent} loading={loading} />
      {error ? <p className="error">{error}</p> : null}

      <section className="paginationRow">
        <button onClick={() => setPage((p) => Math.max(p - 1, 1))} disabled={page === 1}>
          Prev
        </button>
        <span>Page {page}</span>
        <button onClick={() => setPage((p) => p + 1)}>Next</button>
      </section>

      <section className="eventList">
        {events.length ? (
          events.map((event) => (
            <EventCard event={event} key={event._id} onDelete={deleteEvent} />
          ))
        ) : (
          <div className="emptyState">No events yet</div>
        )}
      </section>
    </main>
  );
}