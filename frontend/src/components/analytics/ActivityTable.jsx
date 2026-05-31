export default function ActivityTable({ events = [] }) {
  return (
    <section className="tablePanel">
      <div className="panelHeader">
        <h2>Recent Activity</h2>
        <span>{events.length} visible</span>
      </div>
      <table>
        <thead>
          <tr>
            <th>Zone</th>
            <th>Risk</th>
            <th>Message</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event, index) => {
            const eventTime = event.timestamp || event.createdAt;
            const displayTime = eventTime ? new Date(eventTime).toLocaleTimeString() : "--";

            return (
              <tr key={event._id || `${event.zone}-${index}`}>
                <td><span className="zoneChip">Z{event.zone}</span></td>
                <td><span className={`riskBadge risk${event.risk}`}>{event.risk}</span></td>
                <td>{event.message}</td>
                <td>{displayTime}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}
