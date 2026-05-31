export default function Navbar() {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brandIcon">S180</span>
        <div>
          <strong>Sentinel180</strong>
          <small>sector radar command</small>
        </div>
      </div>
      <div className="topbarRight">
        <span className="telemetryPill">API / Socket / Mongo</span>
        <span className="pill">
          <span className="dot online" />
          System armed
        </span>
      </div>
    </header>
  );
}
