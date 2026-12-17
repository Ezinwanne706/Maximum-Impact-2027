"use client";
import { useEffect, useState } from "react";
import { CONFIG } from "@/config";

const parts = (ms: number) => ({
  Days: Math.floor(ms / 864e5),
  Hours: Math.floor(ms / 36e5) % 24,
  Mins: Math.floor(ms / 6e4) % 60,
  Secs: Math.floor(ms / 1e3) % 60
});

export default function Countdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, new Date(CONFIG.EVENT_DATE).getTime() - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  if (left === null) return <div className="count" />;
  return (
    <div className="count" role="timer" aria-label="Time until Audacity">
      {Object.entries(parts(left)).map(([label, v]) => (
        <div key={label}><b>{String(v).padStart(2, "0")}</b><span>{label}</span></div>
      ))}
    </div>
  );
}
