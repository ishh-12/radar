import { useState } from "react";
import ActivityChart from "../components/analytics/ActivityChart.jsx";
import ActivityTable from "../components/analytics/ActivityTable.jsx";
import { ACTIVITY_LOG } from "../constants/mockData.js";
import { useEvents } from "../hooks/useEvents.js";
import { eventApi } from "../services/api.js";

export default function Analytics() {
  const { events } = useEvents({ live: true });
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleGenerateSummary() {
    setLoading(true);
    setError("");
    try {
      const data = await eventApi.getSummary();
      setSummary(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <header className="pageHeader">
        <div>
          <p className="eyebrow">Analytics</p>
          <h1>Detection History</h1>
        </div>

        <button className="summaryButton" onClick={handleGenerateSummary} disabled={loading}>
          <span className="summaryButtonIcon">{loading ? "..." : "AI"}</span>
          <span>{loading ? "Scanning alerts" : "Generate Summary"}</span>
        </button>
      </header>

      {error ? <p className="error">{error}</p> : null}

      {summary ? (
        <section className="summaryCard">
          <div className="summaryHeader">
            <div>
              <p className="eyebrow">AI Analysis</p>
              <h2>Alert Summary</h2>
            </div>
            <span className="summaryStatus">Last 24h</span>
          </div>

          <p className="summaryText">{summary.summaryText}</p>

          <div className="summaryMetrics">
            <div>
              <span>Total Alerts</span>
              <strong>{summary.totalAlerts}</strong>
            </div>
            <div>
              <span>High Risk</span>
              <strong className="riskHIGH">{summary.highRiskCount}</strong>
            </div>
            <div>
              <span>Medium</span>
              <strong className="riskMEDIUM">{summary.mediumRiskCount}</strong>
            </div>
            <div>
              <span>Most Active</span>
              <strong>Z{summary.mostActiveZone}</strong>
            </div>
          </div>

          {summary.latestAlert ? (
            <div className="summaryLatest">
              <span className={`riskBadge risk${summary.latestAlert.risk}`}>{summary.latestAlert.risk}</span>
              <div>
                <strong>Zone {summary.latestAlert.zone}</strong>
                <p>{summary.latestAlert.message}</p>
              </div>
            </div>
          ) : null}
        </section>
      ) : (
        <section className="summaryEmpty">
          <div className="summaryOrb">AI</div>
          <div>
            <h2>Generate an AI alert brief</h2>
            <p>Summarize total alerts, high-risk activity, and the most active zone from recent sensor data.</p>
          </div>
        </section>
      )}

      <section className="dashboardGrid secondary">
        <ActivityChart events={events} />
        <ActivityTable events={events.length ? events.slice(0, 6) : ACTIVITY_LOG} />
      </section>
    </main>
  );
}
