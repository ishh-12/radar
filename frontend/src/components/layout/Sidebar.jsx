const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "01", meta: "overview" },
  { id: "radar", label: "Live Radar", icon: "02", meta: "180 sweep" },
  { id: "alerts", label: "Alerts", icon: "03", meta: "event feed" },
  { id: "analytics", label: "Analytics", icon: "04", meta: "patterns" },
  { id: "settings", label: "Settings", icon: "05", meta: "controls" },
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <nav className="sideNav" aria-label="Main navigation">
      {NAV_ITEMS.map((item) => (
        <button
          className={`navButton ${activePage === item.id ? "active" : ""}`}
          key={item.id}
          onClick={() => onNavigate(item.id)}
          type="button"
        >
          <span className="navIcon">{item.icon}</span>
          <span>
            <strong>{item.label}</strong>
            <small>{item.meta}</small>
          </span>
        </button>
      ))}
    </nav>
  );
}
