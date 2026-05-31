import { ACTIVITY_SERIES } from "../../constants/mockData.js";

export default function ActivityChart({ events = [] }) {
  const series = events.length
    ? ACTIVITY_SERIES.map((item, index) => ({
        ...item,
        value: events.filter((event) => Number(event.zone) === index + 1).length || item.value,
      }))
    : ACTIVITY_SERIES;
  const max = Math.max(...series.map((item) => item.value), 1);

  return (
    <section className="chartPanel">
      <div className="panelHeader">
        <h2>Activity Chart</h2>
        <span>{series.reduce((sum, item) => sum + item.value, 0)} hits</span>
      </div>
      <div className="bars">
        {series.map((item) => (
          <div className="barColumn" key={item.label}>
            <div className="bar" style={{ height: `${Math.max((item.value / max) * 100, 8)}%` }} title={`${item.label}: ${item.value}`} />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
