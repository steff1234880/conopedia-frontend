import { CLASS_DEMO_TODAY, getBatchClasses, getBatchDetail, getBatchRoster } from './tutorMockData';

/**
 * Batch attendance — local mock store (UI only, no API).
 * Records live in memory for the session: { [batchId]: { [isoDate]: { [studentId]: status } } }.
 * Completed classes are seeded from the class history so the weekly register has data.
 */

export const ATTENDANCE_STATUSES = ['present', 'absent', 'excused'];
export const ATTENDANCE_TODAY = CLASS_DEMO_TODAY;

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const parse = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};

export function addDays(iso, days) {
  const dt = parse(iso);
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

/** Monday of the week that contains `iso`. */
export function weekStart(iso) {
  const day = parse(iso).getUTCDay();
  return addDays(iso, day === 0 ? -6 : 1 - day);
}

export function dateParts(iso) {
  const dt = parse(iso);
  return {
    day: String(dt.getUTCDate()).padStart(2, '0'),
    dayNum: dt.getUTCDate(),
    month: MONTHS[dt.getUTCMonth()],
    monthShort: MONTHS[dt.getUTCMonth()].slice(0, 3),
    year: dt.getUTCFullYear(),
    weekday: WEEKDAYS[dt.getUTCDay()],
    weekdayShort: WEEKDAYS[dt.getUTCDay()].slice(0, 3),
  };
}

/** "05–11 October 2026" (or "28 September – 04 October 2026" across months). */
export function weekLabel(mondayIso) {
  const a = dateParts(mondayIso);
  const b = dateParts(addDays(mondayIso, 6));
  if (a.month === b.month) return `${a.day}–${b.day} ${b.month} ${b.year}`;
  return `${a.day} ${a.monthShort} – ${b.day} ${b.monthShort} ${b.year}`;
}

function batchClasses(batch) {
  return getBatchClasses(batch, getBatchDetail(batch).sessions);
}

/** The class held on a date (if any), used for the saved confirmation. */
export function classOn(batch, iso) {
  return batchClasses(batch).find((c) => c.date === iso) || null;
}

/* ---- store -------------------------------------------------------------- */

const store = new Map();

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
}

function seedBatch(batch) {
  const roster = getBatchRoster(batch);
  const records = {};
  batchClasses(batch)
    .filter((c) => c.status === 'Completed' && c.date <= ATTENDANCE_TODAY)
    .forEach((c) => {
      const attended = c.attended ?? roster.length - 2;
      const missing = Math.max(0, roster.length - attended);
      // Deterministically choose who missed the class; roughly one in three missing is excused.
      const order = roster.map((s) => ({ id: s.id, k: hash(`${c.date}-${s.id}`) })).sort((x, y) => x.k - y.k);
      const statuses = {};
      roster.forEach((s) => (statuses[s.id] = 'present'));
      order.slice(0, missing).forEach((s, i) => (statuses[s.id] = i % 3 === 2 ? 'excused' : 'absent'));
      records[c.date] = statuses;
    });
  return records;
}

function recordsFor(batch) {
  if (!store.has(batch.id)) store.set(batch.id, seedBatch(batch));
  return store.get(batch.id);
}

/** Saved statuses for a date, or null when attendance hasn't been recorded. */
export function getAttendance(batch, iso) {
  const saved = recordsFor(batch)[iso];
  return saved ? { ...saved } : null;
}

export function saveAttendance(batch, iso, statuses) {
  recordsFor(batch)[iso] = { ...statuses };
}

export function countStatuses(statuses) {
  const counts = { present: 0, absent: 0, excused: 0 };
  Object.values(statuses).forEach((s) => {
    if (counts[s] !== undefined) counts[s] += 1;
  });
  return counts;
}

/** Weekly register: 7 days from Monday, each with the saved record (or null). */
export function getWeek(batch, mondayIso) {
  const records = recordsFor(batch);
  const days = Array.from({ length: 7 }, (_, i) => {
    const iso = addDays(mondayIso, i);
    return { iso, ...dateParts(iso), record: records[iso] || null };
  });
  let present = 0;
  let marked = 0;
  days.forEach((d) => {
    if (!d.record) return;
    const c = countStatuses(d.record);
    present += c.present;
    marked += c.present + c.absent + c.excused;
  });
  return {
    days,
    classDays: days.filter((d) => d.record).length,
    rate: marked ? Math.round((present / marked) * 100) : null,
  };
}
