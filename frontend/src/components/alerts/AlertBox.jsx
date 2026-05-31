export default function AlertBox({ event }) {
  const eventTime = event?.timestamp || event?.createdAt;
  const displayTime = eventTime ? new Date(eventTime).toLocaleTimeString() : "--:--";

  return (
    <article className="alertBox">
      <div className="alertTitle">
        <h2>Latest Alert</h2>
        <span className={`risk${event?.risk || "LOW"}`}>{event?.risk || "CLEAR"}</span>
      </div>
      {event ? (
        <p>
          Zone {event.zone}: {event.message}
        </p>
      ) : (
        <p>No alerts received yet.</p>
      )}
      <div className="miniMeta">
        <span>last packet</span>
        <strong>{displayTime}</strong>
      </div>
    </article>
  );
}
