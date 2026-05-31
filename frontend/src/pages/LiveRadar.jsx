import Radar from "../components/radar/Radar.jsx";
import RiskCard from "../components/cards/RiskCard.jsx";
import AlertBox from "../components/alerts/AlertBox.jsx";
import { useEvents } from "../hooks/useEvents.js";
import { useLiveData } from "../hooks/useLiveData.js";

export default function LiveRadar() {
  const { events, connected, error } = useEvents({ live: true });
  const { scanAngle, radarDots, distance, riskLevel } = useLiveData(events);
  const latest = events[0];

  return (
    <main className="page">
      <header className="pageHeader">
        <div>
          <p className="eyebrow">Live Radar</p>
          <h1>180 Degree Sensor Sweep</h1>
        </div>
        <span className="pill">{connected ? "Live socket" : `Range ${distance.toFixed(1)}m`}</span>
      </header>
      {error ? <p className="error">{error}</p> : null}
      <section className="dashboardGrid">
        <div className="radarPanel">
          <Radar angle={scanAngle} dots={radarDots} risk={riskLevel} />
        </div>
        <div className="contentStack">
          <RiskCard risk={riskLevel} event={latest} />
          <AlertBox event={latest} />
        </div>
      </section>
    </main>
  );
}
