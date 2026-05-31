export default function EventCard({ event, onDelete }) {
  const eventTime = event.timestamp || event.createdAt;
  const displayTime = eventTime ? new Date(eventTime).toLocaleString() : "Unknown";

  return (
    <article className={`eventCard risk${event.risk}`}>
      <div className="cardTop">
        <div>
          <span className={`riskBadge risk${event.risk}`}>{event.risk}</span>
          <h3>Zone {event.zone}</h3>
        </div>
        <button className="iconButton" type="button" onClick={() => onDelete(event._id)} aria-label="Delete event">
          x
        </button>
      </div>

      <p>{event.message}</p>

      <dl>
        <div>
          <dt>Zone</dt>
          <dd>{event.zone}</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>{displayTime}</dd>
        </div>
      </dl>
    </article>
  );
}
