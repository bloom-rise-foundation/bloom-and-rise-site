/** Whole calendar days from today to an ISO date (YYYY-MM-DD), in Ghana time (GMT all year, so UTC dates are Accra dates). */
export function daysUntil(isoDate: string, now = new Date()) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Math.round((Date.UTC(y, m - 1, d) - today) / 86_400_000);
}

/** Milliseconds until the next midnight in Ghana, plus a second of margin. */
export function msToMidnight(now = new Date()) {
  return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1) - now.getTime() + 1000;
}
