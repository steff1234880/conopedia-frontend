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
