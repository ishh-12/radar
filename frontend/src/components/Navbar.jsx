export default function Navbar({ connected }) {
  return (
    <header className="navbar">
      <div>
        <p className="eyebrow">Live Event Monitor</p>
        <h1>Radar</h1>
      </div>
      <div className="connection">
        <span className={connected ? "dot online" : "dot"} />
        {connected ? "Live" : "Offline"}
      </div>
    </header>
  );
}
