const OPENS = 8 * 60;
const CLOSES = 19 * 60;

export function toMinutes(text) {
  const match = /^(\d{2}):(\d{2})$/.exec(text ?? '');
  if (!match) throw new Error(`Bad time: ${text}`);
  const minutes = Number(match[1]) * 60 + Number(match[2]);
  if (Number(match[2]) > 59 || minutes % 15 !== 0) {
    throw new Error(`Times must be on the quarter hour: ${text}`);
  }
  return minutes;
}

export function checkDate(text) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text ?? '') || Number.isNaN(Date.parse(text))) {
    throw new Error(`Bad date: ${text}`);
  }
  return text;
}

export function checkSlot(start, end) {
  const from = toMinutes(start);
  const to = toMinutes(end);
  if (from >= to) throw new Error('A booking must end after it starts');
  if (from < OPENS || to > CLOSES) throw new Error('Rooms are open 08:00 to 19:00');
  return { from, to };
}

export function overlaps(a, b) {
  return a.from < b.to && b.from < a.to;
}
