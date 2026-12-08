import { useEffect, useState } from "react";

const STORAGE_KEY = "ssst_launch_deadline";
const DURATION_MS = 48 * 60 * 60 * 1000; // 48 hours

function getDeadline(): number {
  if (typeof window === "undefined") return Date.now() + DURATION_MS;
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored) {
    const d = parseInt(stored, 10);
    if (!Number.isNaN(d) && d > Date.now()) return d;
  }
  const d = Date.now() + DURATION_MS;
  window.localStorage.setItem(STORAGE_KEY, String(d));
  return d;
}

function pad(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

export default function CountdownTimer() {
  const [remaining, setRemaining] = useState(DURATION_MS);

  useEffect(() => {
    const deadline = getDeadline();
    const tick = () => setRemaining(Math.max(0, deadline - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const totalSeconds = Math.floor(remaining / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return (
    <span className="font-mono tabular-nums tracking-wider">
      {pad(hours)}:{pad(minutes)}:{pad(seconds)}
    </span>
  );
}
