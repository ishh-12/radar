const ZONE_LABELS = ["Z1", "Z2", "Z3", "Z4", "Z5", "Z6"];

export default function Radar({ angle = 0, dots = [], risk = "LOW" }) {
  return (
    <div className="radarFrame">
      <div className={`radar radar${risk}`} aria-label="Live 180 degree radar visualization">
        <span className="radarRing ringLarge" />
        <span className="radarRing ringMedium" />
        <span className="radarRing ringSmall" />
        <span className="radarAxis axisLeft" />
        <span className="radarAxis axisCenter" />
        <span className="radarAxis axisRight" />
        <span className="radarGlow" />
        <span className="radarSweep" style={{ transform: `rotate(${angle}deg)` }} />
        {ZONE_LABELS.map((label, index) => (
          <span className="radarZoneLabel" key={label} style={{ "--zone-index": index }}>
            {label}
          </span>
        ))}
        {dots.map((dot) => (
          <span className={`radarDot risk${dot.risk || risk}`} key={dot.id} style={{ "--x": `${dot.x}%`, "--y": `${dot.y}%` }} />
        ))}
      </div>
      <div className="radarMeta">
        <span>0 deg</span>
        <strong>180 degree sweep</strong>
        <span>180 deg</span>
      </div>
    </div>
  );
}
