import type { Timestamp } from "firebase/firestore";

export function formatWhen(ts?: Timestamp | { toDate: () => Date } | null) {
  if (!ts) return "—";
  const d = ts.toDate();
  const diff = Date.now() - d.getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 48) return `${h}h ago`;
  return d.toLocaleDateString();
}

