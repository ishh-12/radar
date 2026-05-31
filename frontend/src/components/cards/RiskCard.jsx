export default function RiskCard({ risk = "LOW", event }) {
  return (
    <article className="riskCard">
      <div className="alertTitle">
        <h2>Risk Level</h2>
        <span className={`risk${risk}`}>{risk}</span>
      </div>
      <div className="riskMeter">
        <div className={`riskFill fill${risk}`} />
      </div>
      <div className="riskScale">
        <span>LOW</span>
        <span>MED</span>
        <span>HIGH</span>
      </div>
      <p style={{ marginTop: 14 }}>
        {event ? `Latest alert from Zone ${event.zone}: ${event.message}` : "Waiting for live sensor activity."}
      </p>
    </article>
  );
}
