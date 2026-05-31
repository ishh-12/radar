import AlertBox from "../components/alerts/AlertBox.jsx";
import ActivityChart from "../components/analytics/ActivityChart.jsx";
import ActivityTable from "../components/analytics/ActivityTable.jsx";
import StatusCard from "../components/cards/StatusCard.jsx";
import RiskCard from "../components/cards/RiskCard.jsx";
import Radar from "../components/radar/Radar.jsx";
import { ACTIVITY_LOG } from "../constants/mockData.js";
import { useEvents } from "../hooks/useEvents.js";
import { useLiveData } from "../hooks/useLiveData.js";
import { useMemo } from "react";

export default function Dashboard() {
  const { events, connected, error } = useEvents({ live: true });
  const { scanAngle, radarDots, distance, riskLevel } = useLiveData(events);

  const stats = useMemo(() => {
    const zones = [...new Set(events.map((event) => event.zone).filter(Boolean))].sort((a, b) => a - b);
    return {
      total: events.length,
      highRisk: events.filter((event) => event.risk === "HIGH").length,
      zones,
      latest: events[0],
    };
  }, [events]);

  return (
    <main className="page">
      <header className="pageHeader">
        <div>
          <p className="eyebrow">Sentinel180</p>
          <h1>180 Degree Radar Dashboard</h1>
        </div>
        <span className={`connection ${connected ? "online" : ""}`}>
          <span className="dot" />
          {connected ? "Live socket" : "Socket offline"}
        </span>
      </header>

      {error ? <p className="error">{error}</p> : null}

      <section className="dashboardGrid">
        <div className="radarPanel">
          <Radar angle={scanAngle} dots={radarDots} risk={riskLevel} />
        </div>
        <div className="statusGrid">
          <StatusCard label="Total Alerts" value={stats.total} tone="cyan" />
          <StatusCard label="High Risk" value={stats.highRisk} tone="danger" />
          <StatusCard label="Active Zones" value={stats.zones.length || 0} tone="neon" />
          <StatusCard label="Nearest Range" value={`${distance.toFixed(1)}m`} tone="warn" />
        </div>
      </section>

      <section className="dashboardGrid secondary">
        <RiskCard risk={riskLevel} event={stats.latest} />
        <AlertBox event={stats.latest} />
      </section>

      <section className="dashboardGrid secondary">
        <ActivityChart events={events} />
        <ActivityTable events={events.length ? events.slice(0, 6) : ACTIVITY_LOG} />
      </section>
    </main>
  );
}
