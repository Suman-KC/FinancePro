export function pad2(n: number) {
  return String(n).padStart(2, "0");
}

export function isoYMD(d: Date) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

export function startOfMonth(year: number, monthIndex: number) {
  return new Date(year, monthIndex, 1, 0, 0, 0);
}

export function endOfMonth(year: number, monthIndex: number) {
  return new Date(year, monthIndex + 1, 0, 23, 59, 59);
}

export function monthsList() {
  return [
    "Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec",
  ];
}

export function yearsRange(centerYear = new Date().getFullYear(), back = 5, forward = 1) {
  const years: number[] = [];
  for (let y = centerYear - back; y <= centerYear + forward; y++) years.push(y);
  return years.reverse();
}
