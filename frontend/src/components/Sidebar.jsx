export default function Sidebar({ total, highRisk, zones }) {
  return (
    <aside className="sidebar">
      <div className="stat">
        <span>Total Events</span>
        <strong>{total}</strong>
      </div>
      <div className="stat danger">
        <span>High Risk</span>
        <strong>{highRisk}</strong>
      </div>
      <div className="zones">
        <span>Active Zones</span>
        <div className="zoneList">
          {zones.length ? zones.map((zone) => <b key={zone}>Z{zone}</b>) : <em>None</em>}
        </div>
      </div>
    </aside>
  );
}
