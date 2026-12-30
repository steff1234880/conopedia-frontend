/**
 * Canopedia Tutor Board — local static mock data.
 *
 * UI preview only: nothing here is fetched from or sent to a backend.
 */

export const TUTOR_PROFILE = {
  firstName: 'Maya',
  fullName: 'Maya Iyer',
  role: 'Senior Nursing Tutor',
  email: 'maya.iyer@example.com',
  phone: '+91 98450 12345',
  specialty: 'NCLEX-RN · Clinical judgment',
  timezone: 'Asia/Kolkata (IST)',
};

export const LEARNING_OVERVIEW = {
  students: { total: 128, finished: 84, inProgress: 44 },
  batches: { total: 12, finished: 7, inProgress: 5 },
  sessions: { conducted: 36, upcoming: 8 },
};

export const BATCHES = [
  { id: 'batch-a', name: 'Batch A', program: 'NCLEX-RN', students: 32, progress: 76, status: 'In progress', startDate: '04 Aug 2026', endDate: '30 Jan 2027', nextSession: 'Today · 10:00 AM', mentor: 'Dr. Jenkins, PhD', schedule: 'Mon · Wed · Fri' },
  { id: 'batch-b', name: 'Batch B', program: 'NCLEX-RN', students: 28, progress: 64, status: 'In progress', startDate: '18 Aug 2026', endDate: '12 Feb 2027', nextSession: 'Today · 11:00 AM', mentor: 'Dr. Patel, RN', schedule: 'Tue · Thu · Sat' },
  { id: 'batch-c', name: 'Batch C', program: 'DHA', students: 24, progress: 52, status: 'In progress', startDate: '01 Sep 2026', endDate: '28 Feb 2027', nextSession: 'Tomorrow · 9:30 AM', mentor: 'Maya Iyer', schedule: 'Mon · Thu' },
  { id: 'batch-d', name: 'Batch D', program: 'NCLEX-RN', students: 22, progress: 38, status: 'In progress', startDate: '15 Sep 2026', endDate: '15 Mar 2027', nextSession: 'Fri · 4:00 PM', mentor: 'Dr. Jenkins, PhD', schedule: 'Wed · Fri' },
  { id: 'batch-e', name: 'Batch E', program: 'DHA', students: 18, progress: 21, status: 'In progress', startDate: '06 Oct 2026', endDate: '06 Apr 2027', nextSession: 'Sat · 10:00 AM', mentor: 'Dr. Patel, RN', schedule: 'Sat · Sun' },
  { id: 'batch-f', name: 'Batch F', program: 'NCLEX-RN', students: 30, progress: 100, status: 'Finished', startDate: '03 Feb 2026', endDate: '28 Jul 2026', nextSession: 'Completed', mentor: 'Maya Iyer', schedule: 'Mon · Wed · Fri' },
  { id: 'batch-g', name: 'Batch G', program: 'NCLEX-RN', students: 26, progress: 100, status: 'Finished', startDate: '10 Jan 2026', endDate: '04 Jul 2026', nextSession: 'Completed', mentor: 'Dr. Jenkins, PhD', schedule: 'Tue · Thu' },
  { id: 'batch-h', name: 'Batch H', program: 'DHA', students: 20, progress: 100, status: 'Finished', startDate: '12 Dec 2025', endDate: '06 Jun 2026', nextSession: 'Completed', mentor: 'Dr. Patel, RN', schedule: 'Mon · Thu' },
  { id: 'batch-i', name: 'Batch I', program: 'NCLEX-RN', students: 25, progress: 100, status: 'Finished', startDate: '01 Nov 2025', endDate: '30 Apr 2026', nextSession: 'Completed', mentor: 'Maya Iyer', schedule: 'Wed · Sat' },
  { id: 'batch-j', name: 'Batch J', program: 'DHA', students: 16, progress: 100, status: 'Finished', startDate: '05 Oct 2025', endDate: '28 Mar 2026', nextSession: 'Completed', mentor: 'Dr. Patel, RN', schedule: 'Tue · Fri' },
  { id: 'batch-k', name: 'Batch K', program: 'NCLEX-RN', students: 29, progress: 100, status: 'Finished', startDate: '02 Sep 2025', endDate: '25 Feb 2026', nextSession: 'Completed', mentor: 'Dr. Jenkins, PhD', schedule: 'Mon · Wed' },
  { id: 'batch-l', name: 'Batch L', program: 'NCLEX-RN', students: 21, progress: 100, status: 'Finished', startDate: '04 Aug 2025', endDate: '29 Jan 2026', nextSession: 'Completed', mentor: 'Maya Iyer', schedule: 'Thu · Sat' },
];

export const STUDENTS = [
  { id: 'st-1', name: 'Aarav Raman', batch: 'Batch A', program: 'NCLEX-RN', email: 'aarav.r@example.com', progress: 88, avgScore: 94, attendance: 98, status: 'On track', lastActive: '12 min ago' },
  { id: 'st-2', name: 'Nisha Kumar', batch: 'Batch B', program: 'NCLEX-RN', email: 'nisha.k@example.com', progress: 41, avgScore: 58, attendance: 72, status: 'Needs attention', lastActive: '3 days ago' },
  { id: 'st-3', name: 'Priya Menon', batch: 'Batch A', program: 'NCLEX-RN', email: 'priya.m@example.com', progress: 79, avgScore: 86, attendance: 94, status: 'On track', lastActive: '1 hr ago' },
  { id: 'st-4', name: 'Rahul Varghese', batch: 'Batch C', program: 'DHA', email: 'rahul.v@example.com', progress: 55, avgScore: 71, attendance: 88, status: 'On track', lastActive: 'Yesterday' },
  { id: 'st-5', name: 'Fatima Sheikh', batch: 'Batch B', program: 'NCLEX-RN', email: 'fatima.s@example.com', progress: 67, avgScore: 79, attendance: 91, status: 'On track', lastActive: '2 hrs ago' },
  { id: 'st-6', name: 'Joel Thomas', batch: 'Batch D', program: 'NCLEX-RN', email: 'joel.t@example.com', progress: 29, avgScore: 52, attendance: 64, status: 'Needs attention', lastActive: '5 days ago' },
  { id: 'st-7', name: 'Sneha Pillai', batch: 'Batch A', program: 'NCLEX-RN', email: 'sneha.p@example.com', progress: 92, avgScore: 90, attendance: 100, status: 'On track', lastActive: '30 min ago' },
  { id: 'st-8', name: 'Arjun Nair', batch: 'Batch E', program: 'DHA', email: 'arjun.n@example.com', progress: 18, avgScore: 63, attendance: 80, status: 'On track', lastActive: 'Today' },
  { id: 'st-9', name: 'Meera Joseph', batch: 'Batch C', program: 'DHA', email: 'meera.j@example.com', progress: 48, avgScore: 67, attendance: 76, status: 'Needs attention', lastActive: '2 days ago' },
  { id: 'st-10', name: 'Kiran Das', batch: 'Batch D', program: 'NCLEX-RN', email: 'kiran.d@example.com', progress: 44, avgScore: 74, attendance: 90, status: 'On track', lastActive: 'Yesterday' },
  { id: 'st-11', name: 'Ananya Rao', batch: 'Batch F', program: 'NCLEX-RN', email: 'ananya.r@example.com', progress: 100, avgScore: 88, attendance: 96, status: 'Completed', lastActive: '2 weeks ago' },
  { id: 'st-12', name: 'Vikram Shetty', batch: 'Batch G', program: 'NCLEX-RN', email: 'vikram.s@example.com', progress: 100, avgScore: 81, attendance: 89, status: 'Completed', lastActive: '1 month ago' },
];

export const LIVE_CLASSES_TODAY = [
  { id: 'lc-1', time: '10:00 – 11:00 AM', status: 'live', title: 'Clinical judgment', batch: 'Batch A', program: 'NCLEX-RN', instructor: 'Dr. Jenkins, PhD', note: 'Today · 3:00–4:00 PM IST', footer: '24 of 32 students joined' },
  { id: 'lc-2', time: '11:00 – 12:00 AM', status: 'upcoming', title: 'Pharmacology essentials', batch: 'Batch B', program: 'NCLEX-RN', instructor: 'Dr. Patel, RN', note: 'Today · 6:00–7:00 PM IST', footer: '28 students scheduled' },
];

export const STUDENT_SPOTLIGHT = [
  { id: 'sp-1', kind: 'top', label: 'Top performer', name: 'Aarav Raman', detail: 'NCLEX-RN Batch A · Assessment average', metric: '94%' },
  { id: 'sp-2', kind: 'attention', label: 'Needs attention', name: 'Nisha Kumar', detail: 'NCLEX-RN Batch B · 2 overdue assignments', metric: null },
];

export const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const SCHEDULE_SESSIONS = [
  { id: 'ss-1', day: 'Mon', time: '10:00 AM', duration: '60 min', title: 'Cardiac rhythm review', batch: 'Batch A', type: 'Live class', instructor: 'Dr. Jenkins, PhD' },
  { id: 'ss-2', day: 'Mon', time: '4:00 PM', duration: '45 min', title: 'DHA licensing Q&A', batch: 'Batch C', type: 'Office hours', instructor: 'Maya Iyer' },
  { id: 'ss-3', day: 'Tue', time: '11:00 AM', duration: '60 min', title: 'Fluids & electrolytes', batch: 'Batch B', type: 'Live class', instructor: 'Dr. Patel, RN' },
  { id: 'ss-4', day: 'Wed', time: '10:00 AM', duration: '60 min', title: 'Clinical judgment', batch: 'Batch A', type: 'Live class', instructor: 'Dr. Jenkins, PhD' },
  { id: 'ss-5', day: 'Wed', time: '11:00 AM', duration: '60 min', title: 'Pharmacology essentials', batch: 'Batch B', type: 'Live class', instructor: 'Dr. Patel, RN' },
  { id: 'ss-6', day: 'Thu', time: '9:30 AM', duration: '90 min', title: 'Mock test walkthrough', batch: 'Batch C', type: 'Assessment', instructor: 'Maya Iyer' },
  { id: 'ss-7', day: 'Fri', time: '4:00 PM', duration: '60 min', title: 'Prioritization & delegation', batch: 'Batch D', type: 'Live class', instructor: 'Dr. Jenkins, PhD' },
  { id: 'ss-8', day: 'Sat', time: '10:00 AM', duration: '60 min', title: 'Maternal health basics', batch: 'Batch E', type: 'Live class', instructor: 'Dr. Patel, RN' },
];

export const ASSIGNMENTS = [
  { id: 'as-1', title: 'Sickle cell crisis case study', batch: 'Batch A', type: 'Case study', dueDate: '11 Dec 2026', submitted: 26, total: 32, toReview: 9, status: 'Active' },
  { id: 'as-2', title: 'Pediatric dosage calculation set', batch: 'Batch B', type: 'Worksheet', dueDate: '08 Dec 2026', submitted: 21, total: 28, toReview: 2, status: 'Overdue' },
  { id: 'as-3', title: 'Prioritization bowtie drill', batch: 'Batch C', type: 'Quiz', dueDate: '13 Dec 2026', submitted: 9, total: 24, toReview: 0, status: 'Active' },
  { id: 'as-4', title: 'Incident report reflection', batch: 'Batch B', type: 'Written', dueDate: '05 Dec 2026', submitted: 25, total: 28, toReview: 1, status: 'Overdue' },
  { id: 'as-5', title: 'Fluids & electrolytes matrix', batch: 'Batch D', type: 'Quiz', dueDate: '16 Dec 2026', submitted: 4, total: 22, toReview: 0, status: 'Active' },
  { id: 'as-6', title: 'ECG strip interpretation', batch: 'Batch A', type: 'Worksheet', dueDate: '28 Nov 2026', submitted: 32, total: 32, toReview: 0, status: 'Completed' },
  { id: 'as-7', title: 'DHA protocol quick check', batch: 'Batch E', type: 'Quiz', dueDate: '25 Nov 2026', submitted: 18, total: 18, toReview: 0, status: 'Completed' },
];

export const WEEKLY_REGISTER = {
  week: '07 – 13 Dec 2026',
  rows: [
    { batch: 'Batch A', days: [94, 91, 88, null, null], average: 91 },
    { batch: 'Batch B', days: [86, 82, 79, null, null], average: 82 },
    { batch: 'Batch C', days: [90, null, 84, null, null], average: 87 },
    { batch: 'Batch D', days: [null, 77, 73, null, null], average: 75 },
    { batch: 'Batch E', days: [null, null, 81, null, null], average: 81 },
  ],
  dayLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
};

export const NOTIFICATIONS = [
  { id: 'n-1', title: '5 new submissions', body: 'Sickle cell crisis case study · Batch A', time: '10 min ago', unread: true },
  { id: 'n-2', title: 'Live class starting', body: 'Clinical judgment · Batch A is live now', time: '25 min ago', unread: true },
  { id: 'n-3', title: 'Attendance dip', body: 'Batch D averaged 73% on Wednesday', time: 'Yesterday', unread: false },
];
