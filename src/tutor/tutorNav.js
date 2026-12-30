import { House, LayoutGrid, Users, CalendarDays, ClipboardList } from 'lucide-react';

export const TUTOR_NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: House },
  { id: 'batches', label: 'Batches', icon: LayoutGrid },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'schedule', label: 'Schedule', icon: CalendarDays },
  { id: 'assignments', label: 'Assignments', icon: ClipboardList },
];

export const PAGE_TITLES = {
  dashboard: 'Dashboard',
  batches: 'Batches',
  students: 'Students',
  schedule: 'Schedule',
  assignments: 'Assignments',
  settings: 'Settings',
};

export const inputClass =
  'w-full h-10 rounded-xl bg-white border border-[#e2e8f0] px-3.5 text-[13px] text-[#0f172a] placeholder:text-[#94a3b8] outline-hidden focus:border-[#0066cc] focus:ring-2 focus:ring-[#0066cc]/15 transition';
