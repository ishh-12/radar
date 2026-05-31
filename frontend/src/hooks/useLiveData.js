import { useEffect, useMemo, useState } from "react";

export function useLiveData(events = []) {
  const [scanAngle, setScanAngle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setScanAngle((angle) => (angle + 2) % 180);
    }, 80);

    return () => clearInterval(interval);
  }, []);

  return useMemo(() => {
    const latest = events[0];
    const riskLevel = latest?.risk || "LOW";
    const distance = latest ? Math.max(0.6, 4.5 - Number(latest.zone) * 0.45) : 3.8;
    const radarDots = (events.length ? events.slice(0, 8) : [{ zone: 1 }, { zone: 3 }, { zone: 5 }]).map((event, index) => {
      const zone = Number(event.zone || index + 1);
      const angle = 162 - ((zone - 1) % 6) * 28;
      const radius = 32 + (index % 3) * 12;
      const radians = (angle * Math.PI) / 180;

      return {
        id: event._id || index,
        risk: event.risk || "LOW",
        x: 50 + Math.cos(radians) * radius,
        y: 94 - Math.sin(radians) * radius,
      };
    });

    return { scanAngle, radarDots, distance, riskLevel };
  }, [events, scanAngle]);
}
