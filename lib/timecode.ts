export function formatTimecode(): string {
  const f = Math.floor(performance.now() / (1000 / 24));
  const ff = f % 24;
  const totalSec = Math.floor(f / 24);
  const ss = totalSec % 60;
  const mm = Math.floor(totalSec / 60) % 60;
  const hh = Math.floor(totalSec / 3600) % 24;
  return [hh, mm, ss, ff].map((n) => String(n).padStart(2, "0")).join(":");
}
