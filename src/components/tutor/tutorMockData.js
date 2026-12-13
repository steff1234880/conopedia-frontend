/**
 * Tutor Board — static mock data (UI presentation only).
 * No API calls, no persistence. Replace with real services when the backend is ready.
 */

export const tutorProfile = {
  firstName: 'Maya',
  fullName: 'Maya Thomas',
  role: 'Senior NCLEX-RN Tutor',
  email: 'maya.thomas@canopedia.example',
  phone: '+91 98765 43210',
  timezone: 'India Standard Time (IST)',
};

export const learningOverview = {
  students: { total: 128, finished: 84, inProgress: 44 },
  batches: { total: 12, finished: 7, inProgress: 5 },
  sessions: { conducted: 36, upcoming: 8 },
};

export const instructors = {
  jenkins: { name: 'Dr. Jenkins, PhD' },
  patel: { name: 'Dr. Patel, RN' },
};

export const todaysClasses = [
  {
    id: 'cls-1',
    time: '10:00 – 11:00 AM',
    title: 'Clinical judgment',
    batch: 'Batch A · NCLEX-RN',
    instructor: instructors.jenkins,
    slot: 'Today · 3:00–4:00 PM IST',
    status: 'live',
    joined: 24,
    capacity: 32,
  },
  {
    id: 'cls-2',
    time: '11:00 – 12:00 AM',
    title: 'Pharmacology essentials',
    batch: 'Batch B · NCLEX-RN',
    instructor: instructors.patel,
    slot: 'Today · 6:00–7:00 PM IST',
    status: 'upcoming',
    scheduled: 28,
  },
];

export const batches = [
  {
    id: 'batch-a',
    name: 'Batch A',
    program: 'NCLEX-RN',
    progress: 76,
    students: 32,
    status: 'In progress',
    startDate: '04 Aug 2026',
    endDate: '27 Nov 2026',
    schedule: 'Mon · Wed · Fri — 3:00 PM IST',
    nextSession: 'Clinical judgment',
    instructor: instructors.jenkins,
  },
  {
    id: 'batch-b',
    name: 'Batch B',
    program: 'NCLEX-RN',
    progress: 64,
    students: 28,
    status: 'In progress',
    startDate: '18 Aug 2026',
    endDate: '11 Dec 2026',
    schedule: 'Tue · Thu — 6:00 PM IST',
    nextSession: 'Pharmacology essentials',
    instructor: instructors.patel,
  },
  {
    id: 'batch-c',
    name: 'Batch C',
    program: 'NCLEX-PN',
    progress: 41,
    students: 24,
    status: 'In progress',
    startDate: '08 Sep 2026',
    endDate: '22 Jan 2027',
    schedule: 'Mon · Thu — 11:00 AM IST',
    nextSession: 'Safety & infection control',
    instructor: instructors.jenkins,
  },
  {
    id: 'batch-d',
    name: 'Batch D',
    program: 'DHA',
    progress: 18,
    students: 20,
    status: 'In progress',
    startDate: '29 Sep 2026',
    endDate: '16 Feb 2027',
    schedule: 'Sat — 10:00 AM IST',
    nextSession: 'Fundamentals of nursing',
    instructor: instructors.patel,
  },
  {
    id: 'batch-e',
    name: 'Batch E',
    program: 'NCLEX-RN',
    progress: 100,
    students: 30,
    status: 'Completed',
    startDate: '03 Mar 2026',
    endDate: '26 Jun 2026',
    schedule: 'Mon · Wed · Fri — 3:00 PM IST',
    nextSession: '—',
    instructor: instructors.jenkins,
  },
  {
    id: 'batch-f',
    name: 'Batch F',
    program: 'NCLEX-RN',
    progress: 100,
    students: 26,
    status: 'Completed',
    startDate: '14 Apr 2026',
    endDate: '07 Aug 2026',
    schedule: 'Tue · Thu — 6:00 PM IST',
    nextSession: '—',
    instructor: instructors.patel,
  },
];

export const students = [
  { id: 's1', name: 'Aarav Raman', batch: 'Batch A', program: 'NCLEX-RN', score: 94, attendance: 98, assignmentsDue: 0, status: 'Top performer', lastActive: '2h ago' },
  { id: 's2', name: 'Nisha Kumar', batch: 'Batch B', program: 'NCLEX-RN', score: 58, attendance: 71, assignmentsDue: 2, status: 'Needs attention', lastActive: '3d ago' },
  { id: 's3', name: 'Priya Menon', batch: 'Batch A', program: 'NCLEX-RN', score: 88, attendance: 94, assignmentsDue: 0, status: 'On track', lastActive: '1h ago' },
  { id: 's4', name: 'Rahul Das', batch: 'Batch C', program: 'NCLEX-PN', score: 76, attendance: 89, assignmentsDue: 1, status: 'On track', lastActive: 'Yesterday' },
  { id: 's5', name: 'Sara Joseph', batch: 'Batch B', program: 'NCLEX-RN', score: 82, attendance: 92, assignmentsDue: 0, status: 'On track', lastActive: '5h ago' },
  { id: 's6', name: 'Kevin Mathew', batch: 'Batch D', program: 'DHA', score: 63, attendance: 76, assignmentsDue: 1, status: 'Needs attention', lastActive: '2d ago' },
  { id: 's7', name: 'Ananya Iyer', batch: 'Batch A', program: 'NCLEX-RN', score: 91, attendance: 97, assignmentsDue: 0, status: 'Top performer', lastActive: '30m ago' },
  { id: 's8', name: 'Joel Varghese', batch: 'Batch C', program: 'NCLEX-PN', score: 70, attendance: 85, assignmentsDue: 1, status: 'On track', lastActive: 'Yesterday' },
  { id: 's9', name: 'Fatima Sheikh', batch: 'Batch D', program: 'DHA', score: 79, attendance: 90, assignmentsDue: 0, status: 'On track', lastActive: '4h ago' },
  { id: 's10', name: 'Meera Pillai', batch: 'Batch B', program: 'NCLEX-RN', score: 85, attendance: 95, assignmentsDue: 0, status: 'On track', lastActive: '1d ago' },
];

export const spotlight = {
  top: { name: 'Aarav Raman', detail: 'NCLEX-RN Batch A · Assessment average', value: '94%' },
  attention: { name: 'Nisha Kumar', detail: 'NCLEX-RN Batch B · 2 overdue assignments' },
};

export const submissionsSummary = { toReview: 12, overdue: 3 };

export const weekDays = [
  { key: 'mon', label: 'Mon', date: 5 },
  { key: 'tue', label: 'Tue', date: 6 },
  { key: 'wed', label: 'Wed', date: 7 },
  { key: 'thu', label: 'Thu', date: 8 },
  { key: 'fri', label: 'Fri', date: 9 },
  { key: 'sat', label: 'Sat', date: 10 },
];

export const scheduleSessions = [
  { id: 'ss1', day: 'mon', time: '3:00 – 4:00 PM', title: 'Prioritization & delegation', batch: 'Batch A', type: 'Live class', status: 'completed' },
  { id: 'ss2', day: 'mon', time: '11:00 – 12:00 PM', title: 'Safety & infection control', batch: 'Batch C', type: 'Live class', status: 'completed' },
  { id: 'ss3', day: 'tue', time: '6:00 – 7:00 PM', title: 'Cardiac medications', batch: 'Batch B', type: 'Live class', status: 'completed' },
  { id: 'ss4', day: 'wed', time: '3:00 – 4:00 PM', title: 'NGN case study review', batch: 'Batch A', type: 'Review', status: 'completed' },
  { id: 'ss5', day: 'thu', time: '6:00 – 7:00 PM', title: 'Dosage calculations', batch: 'Batch B', type: 'Live class', status: 'completed' },
  { id: 'ss6', day: 'thu', time: '11:00 – 12:00 PM', title: 'Mock CAT walkthrough', batch: 'Batch C', type: 'Assessment', status: 'completed' },
  { id: 'ss7', day: 'fri', time: '10:00 – 11:00 AM', title: 'Clinical judgment', batch: 'Batch A', type: 'Live class', status: 'live' },
  { id: 'ss8', day: 'fri', time: '11:00 – 12:00 PM', title: 'Pharmacology essentials', batch: 'Batch B', type: 'Live class', status: 'upcoming' },
  { id: 'ss9', day: 'sat', time: '10:00 – 11:30 AM', title: 'Fundamentals of nursing', batch: 'Batch D', type: 'Live class', status: 'upcoming' },
  { id: 'ss10', day: 'sat', time: '2:00 – 3:00 PM', title: 'Office hours', batch: 'All batches', type: 'Office hours', status: 'upcoming' },
];

export const assignments = [
  { id: 'as1', title: 'NGN case study: Heart failure', batch: 'Batch A', type: 'Case study', due: '12 Oct 2026', submitted: 28, total: 32, toReview: 6, status: 'Active' },
  { id: 'as2', title: 'Pharmacology quiz — Week 6', batch: 'Batch B', type: 'Quiz', due: '08 Oct 2026', submitted: 25, total: 28, toReview: 3, status: 'Overdue' },
  { id: 'as3', title: 'Prioritization worksheet', batch: 'Batch C', type: 'Worksheet', due: '15 Oct 2026', submitted: 10, total: 24, toReview: 2, status: 'Active' },
  { id: 'as4', title: 'Fundamentals reflection', batch: 'Batch D', type: 'Essay', due: '18 Oct 2026', submitted: 4, total: 20, toReview: 1, status: 'Active' },
  { id: 'as5', title: 'Mock CAT — Set 2', batch: 'Batch A', type: 'Assessment', due: '20 Oct 2026', submitted: 0, total: 32, toReview: 0, status: 'Draft' },
  { id: 'as6', title: 'Infection control checklist', batch: 'Batch C', type: 'Worksheet', due: '28 Sep 2026', submitted: 24, total: 24, toReview: 0, status: 'Closed' },
];

export const notifications = [
  { id: 'n1', title: 'Batch A class is live', body: '24 of 32 students have joined Clinical judgment.', time: 'Just now', unread: true },
  { id: 'n2', title: '3 overdue submissions', body: 'Pharmacology quiz — Week 6 (Batch B).', time: '1h ago', unread: true },
  { id: 'n3', title: 'Weekly report ready', body: 'Your attendance register for this week is available.', time: 'Yesterday', unread: false },
];

export const TUTOR_PAGES = ['dashboard', 'batches', 'students', 'schedule', 'assignments', 'settings'];

/* ---- Batch detail (Batches page) ---------------------------------------- */

const BATCH_DETAILS = {
  'batch-a': {
    term: 'Oct–Dec 2026',
    attendanceRate: 92,
    assignmentCount: 12,
    lastClass: { title: 'Clinical judgment', date: '08 Oct', attended: 29 },
    sessions: { completed: 8, upcoming: 2 },
    nextClass: { time: '3:00 PM', title: 'Clinical judgment practice', instructor: 'Dr. Patel, RN', slot: 'Tomorrow · 3:00–4:00 PM IST' },
    course: { title: 'NCLEX-RN Preparation', chapters: 16, author: 'Dr. Maya Nair', notes: 4, videos: 8, audio: 1, readings: 5 },
    submissions: { awaiting: 4, late: 1 },
    highlights: {
      top: { name: 'Aarav Raman', detail: 'Learning progress', value: 94 },
      attention: { name: 'Nisha Kumar', detail: '2 overdue assignments', value: 51 },
    },
  },
  'batch-b': {
    term: 'Aug–Dec 2026',
    attendanceRate: 86,
    assignmentCount: 10,
    lastClass: { title: 'Cardiac medications', date: '06 Oct', attended: 24 },
    sessions: { completed: 7, upcoming: 3 },
    nextClass: { time: '6:00 PM', title: 'Pharmacology essentials', instructor: 'Dr. Patel, RN', slot: 'Today · 6:00–7:00 PM IST' },
    course: { title: 'NCLEX-RN Pharmacology', chapters: 12, author: 'Dr. Maya Nair', notes: 3, videos: 6, audio: 2, readings: 4 },
    submissions: { awaiting: 3, late: 2 },
    highlights: {
      top: { name: 'Meera Pillai', detail: 'Learning progress', value: 85 },
      attention: { name: 'Nisha Kumar', detail: '2 overdue assignments', value: 51 },
    },
  },
};

/** Returns display data for one batch; batches without hand-written detail get sensible defaults. */
export function getBatchDetail(batch) {
  const roster = students.filter((s) => s.batch === batch.name);
  const explicit = BATCH_DETAILS[batch.id];
  if (explicit) return { ...explicit, roster };

  const done = batch.status === 'Completed';
  const sorted = [...roster].sort((a, b) => b.score - a.score);
  const top = sorted[0];
  const low = sorted.length > 1 ? sorted[sorted.length - 1] : null;
  return {
    term: `${batch.startDate.slice(3)} – ${batch.endDate.slice(3)}`,
    attendanceRate: done ? 94 : 88,
    assignmentCount: done ? 14 : 6,
    lastClass: { title: batch.nextSession === '—' ? 'Final review' : batch.nextSession, date: done ? batch.endDate.slice(0, 6) : '07 Oct', attended: batch.students - 2 },
    sessions: done ? { completed: 24, upcoming: 0 } : { completed: 5, upcoming: 3 },
    nextClass: done
      ? null
      : { time: batch.schedule.split('— ')[1]?.replace(' IST', '') || '10:00 AM', title: batch.nextSession, instructor: batch.instructor.name, slot: `Next · ${batch.schedule.split(' — ')[0]}` },
    course: { title: `${batch.program} Preparation`, chapters: 14, author: 'Dr. Maya Nair', notes: 3, videos: 7, audio: 1, readings: 4 },
    submissions: { awaiting: done ? 0 : 2, late: done ? 0 : 1 },
    highlights: {
      top: top ? { name: top.name, detail: 'Learning progress', value: top.score } : null,
      attention: low && low.score < 80 ? { name: low.name, detail: `${low.assignmentsDue} overdue assignment${low.assignmentsDue === 1 ? '' : 's'}`, value: low.score } : null,
    },
    roster,
  };
}

/* ---- Batch roster (Batches → Students tab) ------------------------------ */

const FIRST_NAMES = ['Meera', 'Riya', 'Arjun', 'Diya', 'Rohan', 'Anika', 'Vikram', 'Sneha', 'Karthik', 'Lakshmi', 'Nikhil', 'Pooja', 'Siddharth', 'Tara', 'Varun', 'Neha', 'Adithya', 'Gayathri', 'Harish', 'Isha', 'Jeevan', 'Kavya', 'Manoj', 'Nandana', 'Pranav', 'Reshma', 'Sanjay', 'Uma', 'Vivek', 'Zara'];
const LAST_NAMES = ['Patel', 'Thomas', 'Nair', 'Menon', 'George', 'Reddy', 'Iyer', 'Joseph', 'Krishnan', 'Varma', 'Abraham', 'Pillai', 'Rao', 'Chacko', 'Shetty'];

/** Small deterministic PRNG so the mock roster is stable between renders and reloads. */
function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function performanceFor(progress) {
  if (progress >= 90) return 'Top performer';
  if (progress >= 80) return 'On track';
  if (progress < 60) return 'Needs attention';
  return null;
}

// Named students per batch, matching the Figma references (Students tab rows + Overview highlights).
const ROSTER_SEED = {
  'batch-a': [
    { name: 'Aarav Raman', score: 94, attendance: 96, assignmentsDue: 0, lastActive: '2h ago' },
    { name: 'Meera Patel', score: 87, attendance: 94, assignmentsDue: 0, lastActive: '5h ago' },
    { name: 'Riya Thomas', score: 72, attendance: 89, assignmentsDue: 1, lastActive: '1d ago' },
    { name: 'Priya Menon', score: 88, attendance: 94, assignmentsDue: 0, lastActive: '1h ago' },
    { name: 'Ananya Iyer', score: 91, attendance: 97, assignmentsDue: 0, lastActive: '30m ago' },
    { name: 'Nisha Kumar', score: 51, attendance: 71, assignmentsDue: 2, lastActive: '3d ago' },
  ],
};

const rosterCache = new Map();

/**
 * Full mock roster for a batch (length = batch.students). Students already named elsewhere in the
 * mock data come first so the Overview highlights and this list agree.
 */
export function getBatchRoster(batch) {
  if (rosterCache.has(batch.id)) return rosterCache.get(batch.id);

  const letter = batch.name.replace('Batch ', '');
  const rand = seededRandom(letter.charCodeAt(0) * 7919);
  const known = ROSTER_SEED[batch.id] || students.filter((s) => s.batch === batch.name);
  const used = new Set(known.map((s) => s.name));
  const list = [];

  for (let i = 0; i < batch.students; i += 1) {
    const base = known[i];
    let name = base?.name;
    if (!name) {
      do {
        name = `${FIRST_NAMES[Math.floor(rand() * FIRST_NAMES.length)]} ${LAST_NAMES[Math.floor(rand() * LAST_NAMES.length)]}`;
      } while (used.has(name));
      used.add(name);
    }
    const progress = base ? base.score : Math.round(48 + rand() * 50);
    const attendance = base ? base.attendance : Math.round(62 + rand() * 37);
    const inactive = !base && rand() < 0.12;
    const [first, last] = name.toLowerCase().split(' ');
    const joinedDay = 1 + ((i * 3) % 28);

    list.push({
      id: `${batch.id}-s${i + 1}`,
      studentId: `CNP-${letter}${String(i + 1).padStart(3, '0')}`,
      name,
      email: `${first}.${last}@canopedia.example`,
      program: batch.program,
      batch: batch.name,
      progress,
      attendance,
      status: inactive ? 'Inactive' : 'Active',
      performance: inactive ? null : performanceFor(progress),
      assignmentsDue: base ? base.assignmentsDue : Math.floor(rand() * 3),
      lastActive: base ? base.lastActive : inactive ? '3 weeks ago' : `${1 + Math.floor(rand() * 6)}d ago`,
      joined: `${String(joinedDay).padStart(2, '0')} ${['Aug', 'Sep', 'Oct'][Math.floor(i / 12)]} 2026`,
      joinOrder: batch.students - i,
    });
  }

  rosterCache.set(batch.id, list);
  return list;
}

/* ---- Batch assignments (Batches → Assignments tab) ---------------------- */

const a = (id, title, subject, type, description, assigned, due, submitted, late, toReview, status) => ({
  id, title, subject, type, description, assigned, due, dueTime: '11:59 PM', submitted, late, toReview, status,
});

const BATCH_ASSIGNMENT_SEED = {
  'batch-a': [
    { ...a('ba-12', 'Patient safety reflection', 'Safety & infection control', 'Reflection', 'Reflect on a near-miss event and the safety checks that prevent it.', '—', '—', 0, 0, 0, 'Draft'), edited: { day: 'Today', time: '11:20 AM' } },
    { ...a('ba-11', 'Dosage calculation practice', 'Pharmacology', 'Worksheet', 'Weight-based dosing, IV drip rates and unit conversions.', '—', '—', 0, 0, 0, 'Draft'), edited: { day: 'Yesterday', time: '4:10 PM' } },
    a('ba-10', 'Prioritization practice', 'Management of care', 'Worksheet', 'Rank client needs using ABCs and Maslow across 15 short scenarios.', '11 Oct', '18 Oct', 8, 0, 1, 'Active'),
    a('ba-9', 'Medication safety review', 'Pharmacology', 'Quiz', 'High-alert medications, the rights of administration and error reporting.', '08 Oct', '15 Oct', 19, 0, 1, 'Active'),
    a('ba-8', 'Clinical judgment worksheet', 'Clinical judgment', 'Worksheet', 'Apply the NCSBN clinical judgment model to a post-operative client case.', '05 Oct', '12 Oct', 28, 1, 2, 'Active'),
    a('ba-7', 'NGN case study: Heart failure', 'Medical-surgical', 'Case study', 'Unfolding case study with bow-tie and matrix items.', '28 Sep', '05 Oct', 32, 2, 0, 'Completed'),
    a('ba-6', 'Fluid & electrolytes quiz', 'Physiological adaptation', 'Quiz', 'Imbalances, IV fluid selection and lab value interpretation.', '24 Sep', '30 Sep', 29, 3, 0, 'Overdue'),
    a('ba-5', 'Infection control essay', 'Safety & infection control', 'Essay', 'Standard vs transmission-based precautions with clinical examples.', '20 Sep', '27 Sep', 32, 1, 0, 'Completed'),
    a('ba-4', 'Pediatric growth milestones', 'Pediatrics', 'Worksheet', 'Developmental milestones from infancy to adolescence.', '15 Sep', '22 Sep', 32, 0, 0, 'Completed'),
    a('ba-3', 'Delegation scenarios', 'Management of care', 'Case study', 'Decide what to delegate to UAP and LPN in ward scenarios.', '10 Sep', '17 Sep', 27, 2, 0, 'Overdue'),
    a('ba-2', 'Maternal health case study', 'Maternity', 'Case study', 'Antepartum risk assessment and postpartum care priorities.', '05 Sep', '12 Sep', 32, 0, 0, 'Completed'),
    a('ba-1', 'Cardiac rhythms quiz', 'Medical-surgical', 'Quiz', 'Identify common ECG rhythms and first-line interventions.', '01 Sep', '08 Sep', 32, 1, 0, 'Completed'),
  ],
};

const ASSIGNMENT_POOL = [
  ['Fundamentals review', 'Fundamentals', 'Quiz', 'Core nursing fundamentals and safe practice.'],
  ['Patient safety case study', 'Safety & infection control', 'Case study', 'Identify and prevent safety risks in a ward scenario.'],
  ['Pharmacology drill', 'Pharmacology', 'Quiz', 'Drug classes, side effects and nursing considerations.'],
  ['Care plan worksheet', 'Clinical judgment', 'Worksheet', 'Build a care plan from assessment to evaluation.'],
  ['Communication reflection', 'Psychosocial integrity', 'Reflection', 'Reflect on a therapeutic communication encounter.'],
  ['Mock exam — Section A', 'Exam practice', 'Assessment', 'Timed practice section in exam format.'],
];
const MONTHS = ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'];
const dayLabel = (n) => `${String((n % 28) + 1).padStart(2, '0')} ${MONTHS[Math.min(MONTHS.length - 1, Math.floor(n / 28))]}`;

const assignmentCache = new Map();

/** Assignments for a batch, newest first. Batch A matches the Figma reference; others are generated. */
export function getBatchAssignments(batch, count) {
  if (assignmentCache.has(batch.id)) return assignmentCache.get(batch.id);
  const seeded = BATCH_ASSIGNMENT_SEED[batch.id];
  const total = batch.students;
  let list;
  if (seeded) {
    list = seeded.map((x) => ({ ...x, total }));
  } else {
    const done = batch.status === 'Completed';
    const rand = seededRandom(batch.id.charCodeAt(batch.id.length - 1) * 4241);
    list = Array.from({ length: count }, (_, i) => {
      const [title, subject, type, description] = ASSIGNMENT_POOL[i % ASSIGNMENT_POOL.length];
      const n = count - i; // newest first
      const status = done ? 'Completed' : i === 0 ? 'Draft' : i <= 2 ? 'Active' : i === 3 ? 'Overdue' : 'Completed';
      const submitted =
        status === 'Draft' ? 0 : status === 'Active' ? Math.round(total * (0.3 + rand() * 0.5)) : status === 'Overdue' ? total - 1 - Math.floor(rand() * 3) : total;
      return {
        id: `${batch.id}-as${n}`,
        title: `${title}${i >= ASSIGNMENT_POOL.length ? ` ${Math.floor(i / ASSIGNMENT_POOL.length) + 1}` : ''}`,
        subject, type, description,
        assigned: status === 'Draft' ? '—' : dayLabel(n * 6),
        due: dayLabel(n * 6 + 7),
        dueTime: '11:59 PM',
        edited: status === 'Draft' ? { day: 'Yesterday', time: '5:30 PM' } : null,
        submitted,
        late: status === 'Draft' ? 0 : Math.floor(rand() * 3),
        toReview: status === 'Active' ? 1 + Math.floor(rand() * 2) : 0,
        status,
        total,
      };
    });
  }
  assignmentCache.set(batch.id, list);
  return list;
}

/* ---- Batch classes (Batches → Classes tab) ------------------------------ */

/** "Today" for the demo schedule, so relative labels (Today / Tomorrow) stay stable. */
export const CLASS_DEMO_TODAY = '2026-10-09';

const c = (id, title, subject, instructor, date, start, duration, status, attended = null) => ({
  id, title, subject, instructor, date, start, duration, status, attended,
  link: `https://meet.canopedia.example/${id}`,
});

const BATCH_CLASS_SEED = {
  'batch-a': [
    c('ca-10', 'Clinical judgment practice', 'Clinical judgment', 'Dr. Patel, RN', '2026-10-10', '15:00', 60, 'Upcoming'),
    c('ca-9', 'Medication safety Q&A', 'Pharmacology', 'Dr. Patel, RN', '2026-10-13', '16:30', 60, 'Upcoming'),
    c('ca-8', 'Clinical judgment foundations', 'Clinical judgment', 'Dr. Chen, MD', '2026-10-08', '16:30', 60, 'Completed', 29),
    c('ca-7', 'Prioritization & delegation', 'Management of care', 'Dr. Patel, RN', '2026-10-06', '15:00', 60, 'Completed', 30),
    c('ca-6', 'NGN case study review', 'Clinical judgment', 'Dr. Chen, MD', '2026-10-03', '15:00', 90, 'Completed', 31),
    c('ca-5', 'Fluid & electrolytes', 'Physiological adaptation', 'Dr. Patel, RN', '2026-10-01', '15:00', 60, 'Completed', 28),
    c('ca-4', 'Pharmacology basics', 'Pharmacology', 'Dr. Patel, RN', '2026-09-29', '15:00', 60, 'Completed', 30),
    c('ca-3', 'Infection control essentials', 'Safety & infection control', 'Dr. Chen, MD', '2026-09-26', '15:00', 45, 'Completed', 32),
    c('ca-2', 'Cardiac care review', 'Medical-surgical', 'Dr. Chen, MD', '2026-09-24', '15:00', 60, 'Completed', 31),
    c('ca-1', 'Orientation & exam strategy', 'NCLEX practice', 'Dr. Patel, RN', '2026-09-22', '15:00', 60, 'Completed', 32),
  ],
};

const CLASS_POOL = [
  ['Core concepts review', 'Fundamentals'],
  ['Case study walkthrough', 'Clinical judgment'],
  ['Pharmacology drill', 'Pharmacology'],
  ['Patient safety workshop', 'Safety & infection control'],
  ['Exam strategy session', 'Exam practice'],
  ['Care planning clinic', 'Management of care'],
];

function shiftDate(iso, days) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

const classCache = new Map();

/** Live classes for a batch, newest first. Batch A matches the Figma reference; others are generated. */
export function getBatchClasses(batch, sessions) {
  if (classCache.has(batch.id)) return classCache.get(batch.id);
  let list = BATCH_CLASS_SEED[batch.id];
  if (!list) {
    const done = batch.status === 'Completed';
    const instructor = batch.instructor?.name || 'Dr. Patel, RN';
    const upcoming = done ? 0 : sessions.upcoming;
    list = [];
    // Upcoming (an in-progress batch also has one class live right now, for the demo).
    for (let i = upcoming; i >= 1; i -= 1) {
      const [title, subject] = CLASS_POOL[i % CLASS_POOL.length];
      list.push(c(`${batch.id}-u${i}`, title, subject, instructor, shiftDate(CLASS_DEMO_TODAY, i * 2), '10:00', 60, 'Upcoming'));
    }
    if (!done) list.push(c(`${batch.id}-live`, 'Live doubt-clearing session', 'Exam practice', instructor, CLASS_DEMO_TODAY, '10:00', 60, 'Live'));
    for (let i = 1; i <= sessions.completed; i += 1) {
      const [title, subject] = CLASS_POOL[(i + 2) % CLASS_POOL.length];
      list.push(
        c(`${batch.id}-c${i}`, `${title}${i > CLASS_POOL.length ? ' II' : ''}`, subject, instructor, shiftDate(CLASS_DEMO_TODAY, -i * 3), '10:00', 60, 'Completed', batch.students - (i % 4))
      );
    }
  }
  classCache.set(batch.id, list);
  return list;
}

/* ---- Student profile (Batches → Students → View details) ---------------- */

const PROFILE_SEED = {
  'Aarav Raman': {
    enrolled: '01 Oct 2026',
    hours: 42,
    assignments: { done: 18, total: 20 },
    subjects: [
      { name: 'Clinical judgment', value: 96 },
      { name: 'Pharmacology', value: 89 },
      { name: 'Fundamentals', value: 94 },
    ],
    sessions: { attended: 12, total: 13, last: 'Clinical judgment, 08 Oct', missed: 1 },
    latest: { title: 'Clinical judgment worksheet', state: 'Awaiting review', onTime: true, submitted: 'Today · 10:15 AM' },
    tests: [
      { id: 't1', title: 'NCLEX practice test', date: '08 Oct', minutes: 45, score: 92, max: 100, kind: 'practice', questions: 100 },
      { id: 't2', title: 'Clinical judgment quiz', date: '06 Oct', minutes: 20, score: 18, max: 20, kind: 'quiz', questions: 20 },
      { id: 't3', title: 'Pharmacology assessment', date: '03 Oct', minutes: 30, score: 44, max: 50, kind: 'pharmacology', questions: 50 },
      { id: 't4', title: 'Fundamentals quiz', date: '01 Oct', minutes: 20, score: 19, max: 20, kind: 'quiz', questions: 20 },
      { id: 't5', title: 'Medical-surgical test', date: '28 Sep', minutes: 40, score: 47, max: 50, kind: 'practice', questions: 50 },
      { id: 't6', title: 'Safety & infection quiz', date: '25 Sep', minutes: 15, score: 14, max: 15, kind: 'quiz', questions: 15 },
      { id: 't7', title: 'Diagnostic test', date: '22 Sep', minutes: 60, score: 91, max: 100, kind: 'practice', questions: 100 },
      { id: 't8', title: 'Prioritization quiz', date: '18 Sep', minutes: 25, score: 28, max: 30, kind: 'quiz', questions: 30 },
    ],
    topics: { strong: { name: 'Prioritization', value: 98 }, practice: { name: 'Dosage calculations', value: 72 } },
  },
};

/* Upcoming assessments scheduled for the batch (same for every student in the demo). */
const UPCOMING_TESTS = [
  {
    id: 'u1', title: 'NCLEX readiness assessment', date: '14 Oct', time: '10:00 AM IST', questions: 100, minutes: 90,
    topics: ['Clinical judgment', 'Pharmacology', 'Management of care', 'Safety & infection control'],
  },
  {
    id: 'u2', title: 'Pharmacology checkpoint quiz', date: '18 Oct', time: '4:00 PM IST', questions: 25, minutes: 30,
    topics: ['Dosage calculations', 'Medication safety'],
  },
];
PROFILE_SEED['Aarav Raman'].upcomingTests = UPCOMING_TESTS;

const clamp = (v) => Math.max(20, Math.min(99, Math.round(v)));
const FEEDBACK_POOL = [
  'Clear rationale and well-organized answers.',
  'Good prioritization; cite evidence for each step.',
  'Accurate assessment findings. Expand the nursing diagnoses.',
  'Well done. Watch for unit conversions.',
  'Thorough care plan with realistic outcomes.',
];
const CHANGE_POOL = [
  'Explain why you prioritized the first intervention.',
  'Add the expected outcomes for each intervention.',
  'Revise the medication timings and resubmit.',
];
const SUBMIT_TIMES = ['4:20 PM', '2:30 PM', '6:05 PM', '11:40 AM', '8:15 PM'];

/* Aarav Raman's 20 assignments: the first four match the Figma reference (18 submitted, 2 pending, 1 awaiting review). */
const AARAV_EXTRA_REVIEWED = [
  'NGN case study: Heart failure', 'Fluid & electrolytes quiz', 'Infection control essay', 'Pediatric growth milestones',
  'Delegation scenarios', 'Maternal health case study', 'Cardiac rhythms quiz', 'Pain management plan',
  'Respiratory assessment', 'Wound care reflection', 'Mental health communication', 'Endocrine case study',
  'Lab values worksheet', 'Ethics in nursing essay', 'Care plan: Diabetes',
];
const AARAV_EXTRA_DATES = ['04 Oct', '02 Oct', '30 Sep', '28 Sep', '26 Sep', '24 Sep', '22 Sep', '20 Sep', '18 Sep', '16 Sep', '14 Sep', '12 Sep', '10 Sep', '08 Sep', '06 Sep'];

function aaravAssignmentRows(id) {
  const rows = [
    { title: 'Clinical judgment worksheet', subject: 'Clinical judgment', timing: 'On time', dateLabel: 'Today', time: '10:15 AM', review: 'Awaiting review', rating: null, feedback: '' },
    { title: 'Medication safety review', subject: 'Pharmacology', timing: 'On time', dateLabel: '08 Oct', time: '4:20 PM', review: 'Reviewed', rating: 4.5, feedback: 'Strong reasoning. Recheck dosage calculations.' },
    { title: 'Prioritization practice', subject: 'Management of care', timing: 'On time', dateLabel: '06 Oct', time: '2:30 PM', review: 'Changes requested', rating: null, feedback: 'Explain why you prioritized the first intervention.' },
    { title: 'Patient safety reflection', subject: 'Safety & infection control', timing: 'Pending', dateLabel: 'Due 15 Oct', time: '11:59 PM', review: 'Not submitted', rating: null, feedback: '' },
    { title: 'Dosage calculation practice', subject: 'Pharmacology', timing: 'Pending', dateLabel: 'Due 17 Oct', time: '11:59 PM', review: 'Not submitted', rating: null, feedback: '' },
    ...AARAV_EXTRA_REVIEWED.map((title, i) => ({
      title,
      subject: ['Medical-surgical', 'Physiological adaptation', 'Safety & infection control', 'Pediatrics', 'Management of care'][i % 5],
      timing: 'On time',
      dateLabel: AARAV_EXTRA_DATES[i],
      time: SUBMIT_TIMES[i % SUBMIT_TIMES.length],
      review: 'Reviewed',
      rating: [5, 4.5, 4.5, 5, 4][i % 5],
      feedback: FEEDBACK_POOL[i % FEEDBACK_POOL.length],
    })),
  ];
  return rows.map((r, i) => ({ ...r, id: `${id}-a${i + 1}` }));
}

/**
 * Profile for a roster student (from getBatchRoster). Aarav Raman matches the Figma reference;
 * everyone else is derived from their progress and attendance so numbers stay consistent.
 */
export function getStudentProfile(student, batch) {
  const seed = PROFILE_SEED[student.name];
  const p = student.progress;
  const rand = seededRandom([...student.name].reduce((n, ch) => n + ch.charCodeAt(0), 0) * 31);

  const published = getBatchAssignments(batch, getBatchDetail(batch).assignmentCount).filter((x) => x.status !== 'Draft');
  const missRate = p < 60 ? 0.3 : p < 80 ? 0.12 : 0.03;
  const lateRate = p < 70 ? 0.25 : 0.08;
  const assignmentRows = seed
    ? aaravAssignmentRows(student.id)
    : published.map((x, i) => {
        const row = { id: `${student.id}-${x.id}`, title: x.title, subject: x.subject, rating: null, feedback: '' };
        const r = rand();
        if (i === 0 && p >= 60) return { ...row, timing: 'On time', dateLabel: 'Today', time: '10:15 AM', review: 'Awaiting review' };
        if (r < missRate || (x.status === 'Active' && i === 1 && p < 80)) {
          return { ...row, timing: x.status === 'Active' ? 'Pending' : 'Missed', dateLabel: `Due ${x.due}`, time: x.dueTime || '11:59 PM', review: 'Not submitted' };
        }
        const submitted = { ...row, timing: rand() < lateRate ? 'Late' : 'On time', dateLabel: x.due, time: SUBMIT_TIMES[i % SUBMIT_TIMES.length] };
        if (r < missRate + 0.12) return { ...submitted, review: 'Changes requested', feedback: CHANGE_POOL[i % CHANGE_POOL.length] };
        return {
          ...submitted,
          review: 'Reviewed',
          rating: Math.round((clamp(p + (rand() - 0.5) * 16) / 20) * 2) / 2,
          feedback: FEEDBACK_POOL[i % FEEDBACK_POOL.length],
        };
      });
  const done = assignmentRows.filter((r) => r.review !== 'Not submitted').length;

  if (seed) return { ...seed, progress: p, attendance: student.attendance, assignments: { done, total: assignmentRows.length }, assignmentRows };

  const attended = Math.round((student.attendance / 100) * 13);
  const subjects = [
    { name: 'Clinical judgment', value: clamp(p + 2) },
    { name: 'Pharmacology', value: clamp(p - 6) },
    { name: 'Fundamentals', value: clamp(p + 1) },
  ];
  const latest = assignmentRows.find((r) => r.review !== 'Not submitted') || assignmentRows[0];
  return {
    enrolled: student.joined,
    hours: Math.round(p * 0.42),
    progress: p,
    attendance: student.attendance,
    assignments: { done, total: assignmentRows.length },
    subjects,
    sessions: { attended, total: 13, last: 'Clinical judgment, 08 Oct', missed: 13 - attended },
    latest: latest
      ? { title: latest.title, state: latest.review, onTime: latest.timing === 'On time', submitted: latest.review !== 'Not submitted' ? `${latest.dateLabel} · ${latest.time}` : 'Not submitted' }
      : null,
    tests: [
      { id: 't1', title: 'NCLEX practice test', date: '08 Oct', minutes: 45, score: clamp(p - 3), max: 100, kind: 'practice', questions: 100 },
      { id: 't2', title: 'Clinical judgment quiz', date: '06 Oct', minutes: 20, score: Math.round((clamp(p + 1) / 100) * 20), max: 20, kind: 'quiz', questions: 20 },
      { id: 't3', title: 'Pharmacology assessment', date: '03 Oct', minutes: 30, score: Math.round((clamp(p - 8) / 100) * 50), max: 50, kind: 'pharmacology', questions: 50 },
      { id: 't4', title: 'Diagnostic test', date: '22 Sep', minutes: 60, score: clamp(p - 10), max: 100, kind: 'practice', questions: 100 },
    ],
    upcomingTests: UPCOMING_TESTS,
    topics: {
      strong: { name: p >= 75 ? 'Prioritization' : 'Infection control', value: clamp(p + 6) },
      practice: { name: 'Dosage calculations', value: clamp(p - 18) },
    },
    assignmentRows,
  };
}

/* ---------- Assignment editor (full-page draft editing) ---------- */

export const EDITOR_SUBJECTS = ['Fundamentals', 'Clinical judgment', 'Pharmacology', 'Medical-surgical', 'Pediatrics', 'Maternity', 'Management of care', 'Safety & infection control'];
export const EDITOR_TOPICS = ['Patient safety', 'Infection control', 'Medication safety', 'Dosage calculations', 'Prioritization', 'Care planning'];
export const DUE_TIMES = ['09:00', '12:00', '15:00', '18:00', '21:00', '23:59'];
export const LATE_OPTIONS = ['Allow · Flag as late', 'Allow for 2 days', 'Do not allow'];
export const RATING_SCALES = ['5 stars', '10 points', 'Pass / Fail'];
/* Extra detail for the seeded drafts; anything else falls back to the draft's own fields. */
const DRAFT_DETAILS = {
  'Patient safety reflection': {
    subject: 'Fundamentals',
    topic: 'Patient safety',
    instructions: 'Reflect on a patient-safety scenario. Identify the risks, explain your intervention, and describe how you would prevent recurrence.',
    due: '2026-10-15',
    files: [{ id: 'f1', name: 'patient-safety-guide.pdf', meta: 'PDF · 1.2 MB' }],
  },
  'Dosage calculation practice': {
    subject: 'Pharmacology',
    topic: 'Dosage calculations',
    due: '2026-10-17',
    files: [{ id: 'f1', name: 'dosage-formulas.pdf', meta: 'PDF · 640 KB' }],
  },
};

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Initial editor form for a draft assignment. */
export function draftToForm(assignment, batch) {
  const seed = DRAFT_DETAILS[assignment.title] || {};
  const desc = assignment.description && assignment.description !== 'No description added.' ? assignment.description : '';
  const instructions = seed.instructions || desc;
  return {
    id: assignment.id,
    title: assignment.title,
    batchId: batch.id,
    subject: seed.subject || (EDITOR_SUBJECTS.includes(assignment.subject) ? assignment.subject : EDITOR_SUBJECTS[0]),
    topic: seed.topic || EDITOR_TOPICS[0],
    instructionsHtml: escapeHtml(instructions),
    instructionsText: instructions,
    files: seed.files || [],
    due: assignment.dueIso || seed.due || '',
    time: assignment.timeRaw || '23:59',
    late: LATE_OPTIONS[0],
    maxScore: '20',
    scale: RATING_SCALES[0],
    type: assignment.type,
  };
}

