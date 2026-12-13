import { batches, students, spotlight, getBatchDetail, getBatchClasses, getBatchAssignments } from './tutorMockData';
import { ATTENDANCE_TODAY, addDays, getWeek, weekLabel, weekStart, countStatuses } from './attendanceStore';

/**
 * Dashboard → Weekly report (UI only).
 * Every figure is derived from the Tutor Board's local mock data: batches, class history,
 * assignments and the attendance store (so attendance saved in Batches shows up here).
 */

// Learning activity has no per-week mock source yet, so it's a fixed demo value.
const LEARNING_ACTIVITY = { progressDelta: 4, scoreDelta: 3, learningHours: 312, testsCompleted: 8 };

const MONTH_INDEX = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };

/** "08 Oct" → ISO date in the demo term (Aug–Dec 2026, Jan–Feb 2027). */
function labelToIso(label) {
  const [d, m] = String(label).split(' ');
  if (!(m in MONTH_INDEX)) return null;
  const year = MONTH_INDEX[m] <= 1 ? 2027 : 2026;
  return `${year}-${String(MONTH_INDEX[m] + 1).padStart(2, '0')}-${d.padStart(2, '0')}`;
}

const inWeek = (iso, monday) => iso && iso >= monday && iso <= addDays(monday, 6);
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

function batchWeek(batch, monday) {
  const detail = getBatchDetail(batch);
  const week = getWeek(batch, monday);
  const totals = { present: 0, absent: 0, excused: 0 };
  week.days.forEach((d) => {
    if (!d.record) return;
    const c = countStatuses(d.record);
    totals.present += c.present;
    totals.absent += c.absent;
    totals.excused += c.excused;
  });
  const marked = totals.present + totals.absent + totals.excused;

  const classesHeld = getBatchClasses(batch, detail.sessions).filter((c) => c.status === 'Completed' && inWeek(c.date, monday)).length;
  const assignments = getBatchAssignments(batch, detail.assignmentCount);
  const published = assignments.filter((a) => inWeek(labelToIso(a.assigned), monday));
  const toReview = assignments.reduce((n, a) => n + (a.toReview || 0), 0);
  const staleCutoff = addDays(ATTENDANCE_TODAY, -2);
  const staleReview = assignments.filter((a) => a.toReview && (labelToIso(a.assigned) || '') <= staleCutoff).reduce((n, a) => n + a.toReview, 0);

  return {
    batch,
    week,
    totals,
    marked,
    attendance: marked ? pct(totals.present, marked) : null,
    classesHeld,
    submissions: published.reduce((n, a) => n + (a.submitted || 0), 0),
    published: published.length,
    toReview,
    staleReview,
  };
}

function weekAttendanceRate(active, monday) {
  let present = 0;
  let marked = 0;
  active.forEach((b) => {
    const r = batchWeek(b, monday);
    present += r.totals.present;
    marked += r.marked;
  });
  return marked ? pct(present, marked) : null;
}

export function defaultReportWeek() {
  return weekStart(ATTENDANCE_TODAY);
}

export function getWeeklyReport(monday) {
  const active = batches.filter((b) => b.status === 'In progress');
  const rows = active.map((b) => batchWeek(b, monday));

  const studentCount = active.reduce((n, b) => n + b.students, 0);
  const totals = rows.reduce(
    (t, r) => ({ present: t.present + r.totals.present, absent: t.absent + r.totals.absent, excused: t.excused + r.totals.excused }),
    { present: 0, absent: 0, excused: 0 }
  );
  const marked = totals.present + totals.absent + totals.excused;
  const rate = marked ? pct(totals.present, marked) : null;
  const prevRate = weekAttendanceRate(active, addDays(monday, -7));
  const delta = rate !== null && prevRate !== null ? rate - prevRate : null;
  const classesHeld = rows.reduce((n, r) => n + r.classesHeld, 0);
  const classDays = rows.reduce((n, r) => n + r.week.classDays, 0);

  // Attendance across all batches, per weekday (only days with recorded classes).
  const days = Array.from({ length: 7 }, (_, i) => {
    const iso = addDays(monday, i);
    let present = 0;
    let enrolled = 0;
    rows.forEach((r) => {
      const rec = r.week.days[i].record;
      if (!rec) return;
      const c = countStatuses(rec);
      present += c.present;
      enrolled += c.present + c.absent + c.excused;
    });
    return { iso, label: r0(rows, i), present, enrolled, rate: enrolled ? pct(present, enrolled) : null };
  });
  const heldDays = days.filter((d) => d.rate !== null);
  const emptyDays = days.filter((d) => d.rate === null);

  const avgProgress = Math.round(active.reduce((n, b) => n + b.progress, 0) / active.length);
  const activeNames = new Set(active.map((b) => b.name));
  const scored = students.filter((s) => activeNames.has(s.batch));
  const avgScore = scored.length ? Math.round(scored.reduce((n, s) => n + s.score, 0) / scored.length) : 0;

  const submissions = rows.reduce((n, r) => n + r.submissions, 0);
  const awaiting = rows.reduce((n, r) => n + r.toReview, 0);
  const reviewed = Math.max(0, submissions - awaiting);
  const stale = rows.reduce((n, r) => n + r.staleReview, 0);
  const published = rows.reduce((n, r) => n + r.published, 0);

  const topProgress = [...active].sort((a, b) => b.progress - a.progress)[0];
  const biggestQueue = [...rows].sort((a, b) => b.toReview - a.toReview)[0];
  const lowestDay = [...heldDays].sort((a, b) => a.rate - b.rate)[0];
  const behind = active.filter((b) => b.progress < avgProgress);

  const top = students.find((s) => s.name === spotlight.top.name);
  const attention = students.find((s) => s.name === spotlight.attention.name);

  return {
    monday,
    label: weekLabel(monday),
    isCurrentWeek: monday === weekStart(ATTENDANCE_TODAY),
    stats: { students: studentCount, batches: active.length, classesHeld, submissions },
    pulse: { rate, delta, ...totals, marked, classDays },
    rows,
    topProgress,
    days: heldDays,
    emptyDays,
    learning: { avgProgress, avgScore, ...LEARNING_ACTIVITY },
    review: { reviewed, awaiting, reviewedPct: pct(reviewed, reviewed + awaiting), stale, published },
    spotlight: {
      top: top && { name: top.name, batch: top.batch, detail: `Top performer · ${top.score}% assessment average` },
      attention: attention && { name: attention.name, batch: attention.batch, detail: `Needs follow-up · ${attention.assignmentsDue} overdue assignments` },
    },
    focus: [
      biggestQueue && biggestQueue.toReview > 0 && {
        title: `Review ${biggestQueue.batch.name} first`,
        body: `${biggestQueue.toReview} submissions are waiting—the largest queue.`,
      },
      lowestDay && {
        title: `Follow up after ${lowestDay.label.long}`,
        body: `Attendance fell to ${lowestDay.rate}%, the week’s lowest day.`,
      },
      behind.length > 0 && {
        title: `Support ${joinNames(behind.map((b) => b.name.replace('Batch ', '')))}’s learning progress`,
        body: `${behind.length === 1 ? 'This batch is' : behind.length === 2 ? 'Both batches are' : 'These batches are'} below the ${avgProgress}% overall average.`,
      },
    ].filter(Boolean),
  };
}

function r0(rows, i) {
  const d = rows[0]?.week.days[i];
  return d ? { short: `${d.weekdayShort} ${d.day}`, long: d.weekday, weekdayShort: d.weekdayShort } : { short: '', long: '', weekdayShort: '' };
}

function joinNames(list) {
  if (list.length <= 1) return list.join('');
  return `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`;
}
