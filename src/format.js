// A year in a book record is a number, negative before the common era, or missing.
export function formatYear(year) {
  if (year === null || year === undefined || year === '') return 'unknown';
  const n = Number(year);
  if (!Number.isInteger(n)) return 'unknown';
  if (n < 0) return `c. ${-n} BC`;
  return String(n);
}

// Both ends of a range; a missing end leaves the other one on its own.
export function formatRange(from, to) {
  const start = formatYear(from);
  const end = formatYear(to);
  if (end === 'unknown' || end === start) return start;
  if (start === 'unknown') return end;
  return `${start}–${end}`;
}
