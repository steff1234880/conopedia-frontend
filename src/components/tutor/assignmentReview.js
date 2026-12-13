import { batches, getBatchRoster } from './tutorMockData';

/**
 * Workspace → Assignments → submissions & review (UI only).
 * Submissions are generated from each assignment's counts and its batch roster, then kept in
 * memory so grades and feedback sent during the session stay visible.
 */

export const MAX_MARKS = 20;
export const GRADES = ['A', 'B', 'C', 'D', 'F'];
export const RATING_LABELS = ['', 'Needs work', 'Fair', 'Satisfactory', 'Good work', 'Excellent'];

export function gradeFor(percent) {
  if (percent >= 90) return 'A';
  if (percent >= 80) return 'B';
  if (percent >= 70) return 'C';
  if (percent >= 60) return 'D';
  return 'F';
}

const AWAITING_TIMES = ['10:15 AM', '12:10 PM', '2:40 PM', '4:05 PM', '6:30 PM', '8:20 PM', '9:45 PM'];
const REVIEWED_TIMES = ['11:20 AM', '7:05 PM', '4:30 PM', '9:40 AM', '3:15 PM', '8:50 PM'];
const NOTES = [
  'I focused on patient prioritization and explained the reasoning behind each intervention.',
  'I used the clinical judgment model for each step and added references at the end.',
  'Section 3 was difficult — I have noted my questions in the margin.',
  'I compared two approaches and explained why I chose the safer option.',
];
const FEEDBACK = [
  'Clear structure and well-reasoned priorities. Add one more supporting reference next time.',
  'Good effort. Revisit the assessment cues before choosing interventions.',
  'Excellent clinical reasoning and accurate rationale throughout.',
  'Solid work. Watch your timing on the final section.',
];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "12 Oct 2026" → "12 Oct", shifted back by `days`. */
function dayBefore(due, days) {
  const [d, m, y] = due.split(' ');
  const dt = new Date(Date.UTC(Number(y), MONTHS.indexOf(m), Number(d) - days));
  return `${String(dt.getUTCDate()).padStart(2, '0')} ${MONTHS[dt.getUTCMonth()]}`;
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function batchOf(assignment) {
  return batches.find((b) => b.name === assignment.batch) || batches[0];
}

/** App-header title for each review step (the grading step has its own header bar). */
export function reviewTitle(flow) {
  const batch = batchOf(flow.assignment);
  if (flow.view === 'list') return `${batch.name} · Assignment submissions`;
  if (flow.view === 'sent') return flow.justSent ? 'Assignment · Feedback sent' : 'Assignment · Submission feedback';
  return null;
}

function generate(assignment) {
  const batch = batchOf(assignment);
  const roster = getBatchRoster(batch).slice(0, assignment.total);
  const lateCount = assignment.submitted ? (assignment.status === 'Overdue' ? 3 : 1) : 0;
  const lateIdx = new Set([1, ...Array.from({ length: lateCount - 1 }, (_, i) => assignment.submitted - 1 - i)].slice(0, lateCount));

  return roster.map((s, i) => {
    const base = {
      id: `${assignment.id}-${s.id}`,
      student: s,
      file: `${slug(assignment.title).split('-').slice(0, 2).join('-')}-${s.name.split(' ')[0].toLowerCase()}.pdf`,
      fileMeta: `PDF · ${(1.2 + (i % 5) * 0.2).toFixed(1)} MB · ${4 + (i % 3)} pages`,
      note: NOTES[i % NOTES.length],
      draft: null,
    };
    if (i >= assignment.submitted) return { ...base, state: 'missing', late: false, dateLabel: '—', time: '' };
    const late = lateIdx.has(i);
    // Awaiting review: roster order, skipping the 3rd student so the list mixes states (matches the design).
    if (i < 2 ? i < assignment.toReview : i >= 3 && i < assignment.toReview + 1) {
      return { ...base, state: 'awaiting', late, dateLabel: 'Today', time: AWAITING_TIMES[i % AWAITING_TIMES.length] };
    }
    const marks = Math.max(8, Math.min(MAX_MARKS, Math.round((s.progress / 100) * MAX_MARKS)));
    const rating = Math.max(1, Math.min(5, Math.round(s.progress / 20)));
    return {
      ...base,
      state: 'reviewed',
      late,
      dateLabel: dayBefore(assignment.due, 2 + (i % 5)),
      time: REVIEWED_TIMES[i % REVIEWED_TIMES.length],
      review: { marks, rating, grade: gradeFor((marks / MAX_MARKS) * 100), feedback: FEEDBACK[i % FEEDBACK.length] },
    };
  });
}

const store = new Map();

export function getSubmissions(assignment) {
  if (!store.has(assignment.id)) store.set(assignment.id, generate(assignment));
  return store.get(assignment.id);
}

export function getSubmission(assignment, id) {
  return getSubmissions(assignment).find((s) => s.id === id) || null;
}

export function summarize(list) {
  const submitted = list.filter((s) => s.state !== 'missing');
  return {
    total: list.length,
    submitted: submitted.length,
    awaiting: list.filter((s) => s.state === 'awaiting').length,
    reviewed: list.filter((s) => s.state === 'reviewed').length,
    missing: list.length - submitted.length,
    late: submitted.filter((s) => s.late).length,
  };
}

function update(assignment, id, patch) {
  const list = getSubmissions(assignment);
  const i = list.findIndex((s) => s.id === id);
  if (i >= 0) list[i] = { ...list[i], ...patch };
}

export function saveReviewDraft(assignment, id, draft) {
  update(assignment, id, { draft });
}

export function sendFeedback(assignment, id, review) {
  update(assignment, id, { state: 'reviewed', review, draft: null });
}
