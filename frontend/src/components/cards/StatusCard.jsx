export default function StatusCard({ label, value, tone = "cyan" }) {
  return (
    <article className={`statusCard tone${tone[0].toUpperCase()}${tone.slice(1)}`}>
      <div className="statusCardTop">
        <span>{label}</span>
        <i />
      </div>
      <strong>{value}</strong>
      <small>live metric</small>
    </article>
  );
}
