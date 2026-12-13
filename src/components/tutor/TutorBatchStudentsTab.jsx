import React, { useMemo, useState } from 'react';
import { Search, ChevronDown, Mail, Hash, CalendarDays, Clock3, ClipboardList } from 'lucide-react';
import { getBatchRoster } from './tutorMockData';
import { Card, InitialsAvatar, ProgressBar, Modal, PrimaryButton, SecondaryButton, EmptyState } from './TutorUI';

/* Batches → Students tab (UI only, local mock roster). */

const PAGE_SIZE = 8;

const STATUS_OPTIONS = [
  { value: 'all', label: 'All students' },
  { value: 'Active', label: 'Active' },
  { value: 'Inactive', label: 'Inactive' },
];
const ATTENDANCE_OPTIONS = [
  { value: 'all', label: 'All attendance' },
  { value: 'high', label: '90% and above' },
  { value: 'mid', label: '75% – 89%' },
  { value: 'low', label: 'Below 75%' },
];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'progress', label: 'Progress: high–low' },
  { value: 'attendance', label: 'Attendance: high–low' },
];

const ATTENDANCE_TEST = {
  all: () => true,
  high: (a) => a >= 90,
  mid: (a) => a >= 75 && a < 90,
  low: (a) => a < 75,
};

const SORTERS = {
  newest: (a, b) => b.joinOrder - a.joinOrder,
  name: (a, b) => a.name.localeCompare(b.name),
  progress: (a, b) => b.progress - a.progress,
  attendance: (a, b) => b.attendance - a.attendance,
};

const PERFORMANCE_STYLE = {
  'Top performer': 'bg-[#e8f1fd] text-[#0a66d8]',
  'On track': 'bg-[#dff5ec] text-[#15803d]',
  'Needs attention': 'bg-[#fdecec] text-[#dc2626]',
};

/* ---------- pieces ---------- */

function PillSelect({ value, onChange, options, label, prefix }) {
  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none h-8 pl-3 pr-7 rounded-full bg-white border border-[#e8eef6] text-[11.5px] text-[#334155] hover:border-[#bcd5f3] focus:outline-none focus:border-[#0a66d8] focus:ring-3 focus:ring-[#0a66d8]/12 cursor-pointer"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {prefix ? `${prefix}: ${o.label}` : o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 w-3.5 h-3.5 text-[#475569]" />
    </label>
  );
}

function Performance({ value }) {
  if (!value) return <span className="text-[12px] text-[#94a3b8]">—</span>;
  return <span className={`inline-flex items-center h-5.5 px-2.5 rounded-full text-[10.5px] font-medium whitespace-nowrap ${PERFORMANCE_STYLE[value]}`}>{value}</span>;
}

function Status({ value }) {
  const active = value === 'Active';
  return (
    <span className={`inline-flex items-center gap-1.5 text-[11.5px] font-medium ${active ? 'text-[#15803d]' : 'text-[#64748b]'}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-[#22c55e]' : 'bg-[#cbd5e1]'}`} />
      {value}
    </span>
  );
}

function ProgressCell({ value }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-24 xl:w-28">
        <ProgressBar value={value} tone={value < 60 ? 'bg-[#ef4444]' : 'bg-[#0a66d8]'} />
      </div>
      <span className="text-[12px] font-medium text-[#0f172a] w-8">{value}%</span>
    </div>
  );
}

function attendanceClass(a) {
  if (a < 75) return 'text-[#dc2626]';
  return 'text-[#0f172a]';
}

function Pagination({ page, pages, onChange }) {
  const btn = 'h-7 min-w-7 px-2.5 rounded-lg text-[11.5px] transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed';
  return (
    <nav className="flex items-center gap-1" aria-label="Pagination">
      <button type="button" className={`${btn} bg-[#f4f7fb] text-[#475569] hover:bg-[#eaf0f7]`} disabled={page === 1} onClick={() => onChange(page - 1)}>
        Previous
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          aria-current={n === page ? 'page' : undefined}
          onClick={() => onChange(n)}
          className={`${btn} px-0 ${n === page ? 'bg-[#e8f1fd] text-[#0a66d8] font-semibold' : 'text-[#475569] hover:bg-[#f4f7fb]'}`}
        >
          {n}
        </button>
      ))}
      <button type="button" className={`${btn} text-[#475569] hover:bg-[#f4f7fb]`} disabled={page === pages} onClick={() => onChange(page + 1)}>
        Next
      </button>
    </nav>
  );
}

function DetailRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-2 py-1.5">
      <Icon className="w-3.5 h-3.5 text-[#64748b] shrink-0" />
      <span className="text-[11.5px] text-[#64748b] w-24 shrink-0">{label}</span>
      <span className="text-[12px] text-[#0f172a] min-w-0 truncate">{value}</span>
    </div>
  );
}

function StudentDetailsModal({ student, onClose, notify }) {
  return (
    <Modal
      open={!!student}
      title="Student details"
      onClose={onClose}
      footer={
        <>
          <SecondaryButton onClick={onClose}>Close</SecondaryButton>
          <PrimaryButton
            icon={Mail}
            onClick={() => {
              notify(`Message to ${student.name} drafted (demo)`);
              onClose();
            }}
          >
            Message
          </PrimaryButton>
        </>
      }
    >
      {student && (
        <div>
          <div className="flex items-center gap-3">
            <InitialsAvatar name={student.name} size="w-11 h-11" text="text-[13px]" />
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-semibold text-[#0f172a]">{student.name}</p>
              <p className="text-[11.5px] text-[#64748b]">{student.program} · {student.batch}</p>
            </div>
            <Status value={student.status} />
          </div>

          <div className="mt-3.5 grid grid-cols-2 gap-2.5">
            <div className="rounded-lg bg-[#f4f7fb] px-3 py-2">
              <p className="text-[10.5px] text-[#64748b]">Learning progress</p>
              <p className="text-[17px] font-semibold text-[#0f172a] leading-tight">{student.progress}%</p>
              <div className="mt-1.5"><ProgressBar value={student.progress} tone={student.progress < 60 ? 'bg-[#ef4444]' : 'bg-[#0a66d8]'} /></div>
            </div>
            <div className="rounded-lg bg-[#f4f7fb] px-3 py-2">
              <p className="text-[10.5px] text-[#64748b]">Attendance</p>
              <p className={`text-[17px] font-semibold leading-tight ${attendanceClass(student.attendance)}`}>{student.attendance}%</p>
              <div className="mt-1.5"><ProgressBar value={student.attendance} tone={student.attendance < 75 ? 'bg-[#ef4444]' : 'bg-[#15803d]'} /></div>
            </div>
          </div>

          <div className="mt-3 divide-y divide-[#f1f5f9]">
            <DetailRow icon={Hash} label="Student ID" value={student.studentId} />
            <DetailRow icon={Mail} label="Email" value={student.email} />
            <DetailRow icon={CalendarDays} label="Joined" value={student.joined} />
            <DetailRow icon={Clock3} label="Last active" value={student.lastActive} />
            <DetailRow icon={ClipboardList} label="Pending work" value={student.assignmentsDue ? `${student.assignmentsDue} assignment${student.assignmentsDue > 1 ? 's' : ''} due` : 'None'} />
          </div>

          <div className="mt-2 flex items-center gap-2">
            <span className="text-[11.5px] text-[#64748b]">Performance</span>
            <Performance value={student.performance} />
          </div>
        </div>
      )}
    </Modal>
  );
}

/* ---------- tab ---------- */

export default function TutorBatchStudentsTab({ batch, notify, onOpenStudent }) {
  const roster = getBatchRoster(batch);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [attendance, setAttendance] = useState('all');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return roster
      .filter(
        (s) =>
          (status === 'all' || s.status === status) &&
          ATTENDANCE_TEST[attendance](s.attendance) &&
          (!q || s.name.toLowerCase().includes(q) || s.email.includes(q) || s.studentId.toLowerCase().includes(q))
      )
      .sort(SORTERS[sort]);
  }, [roster, query, status, attendance, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const from = filtered.length ? (current - 1) * PAGE_SIZE + 1 : 0;
  const to = (current - 1) * PAGE_SIZE + visible.length;

  // Any filter change returns to the first page.
  const withReset = (setter) => (v) => {
    setter(v);
    setPage(1);
  };

  const activeCount = roster.filter((s) => s.status === 'Active').length;

  return (
    <div>
      {/* Heading + filters */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2.5 mb-3">
        <div>
          <h2 className="text-[17px] font-semibold text-[#0f172a] leading-tight">Students</h2>
          <p className="text-[11.5px] text-[#475569] mt-0.5">
            {roster.length} allocated students · {batch.name} · {activeCount} active
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <PillSelect label="Filter by status" value={status} onChange={withReset(setStatus)} options={STATUS_OPTIONS} />
          <PillSelect label="Filter by attendance" value={attendance} onChange={withReset(setAttendance)} options={ATTENDANCE_OPTIONS} />
          <PillSelect label="Sort students" prefix="Sort" value={sort} onChange={withReset(setSort)} options={SORT_OPTIONS} />
        </div>
      </div>

      <Card className="overflow-hidden">
        {/* Toolbar */}
        <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#64748b] pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => withReset(setQuery)(e.target.value)}
              placeholder="Search name, email or ID"
              aria-label="Search students"
              className="w-full h-8 pl-8.5 pr-3 rounded-full bg-[#f4f7fb] border border-[#e3eaf3] text-[12px] text-[#0f172a] placeholder:text-[#64748b] focus:outline-none focus:bg-white focus:border-[#0a66d8] focus:ring-3 focus:ring-[#0a66d8]/12 transition"
            />
          </div>
          <p className="hidden sm:block text-[11px] text-[#64748b] shrink-0">Progress &amp; attendance at a glance</p>
        </div>

        {visible.length === 0 ? (
          <div className="border-t border-[#eef2f6]">
            <EmptyState title="No students found" body="Try a different search or filter." />
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden lg:block">
              <table className="w-full text-left">
                <thead className="bg-[#f6f9fc] border-y border-[#eef2f6] text-[11px] text-[#475569]">
                  <tr>
                    <th className="px-3.5 py-2 font-medium">Student</th>
                    <th className="hidden xl:table-cell px-3 py-2 font-medium">Student ID</th>
                    <th className="px-3 py-2 font-medium">Progress</th>
                    <th className="px-3 py-2 font-medium">Attendance</th>
                    <th className="px-3 py-2 font-medium">Status</th>
                    <th className="px-3 py-2 font-medium">Performance</th>
                    <th className="px-3.5 py-2 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f1f5f9]">
                  {visible.map((s) => (
                    <tr key={s.id} className={`hover:bg-[#f9fbfe] transition ${s.status === 'Inactive' ? 'opacity-70' : ''}`}>
                      <td className="px-3.5 py-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <InitialsAvatar name={s.name} size="w-8 h-8" />
                          <div className="min-w-0">
                            <p className="text-[12.5px] font-medium text-[#0f172a] leading-tight truncate">{s.name}</p>
                            <p className="text-[10.5px] text-[#64748b] truncate max-w-[230px]">
                              {s.email}
                              <span className="xl:hidden"> · {s.studentId}</span>
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="hidden xl:table-cell px-3 py-2 text-[11.5px] text-[#334155] font-medium tabular-nums">{s.studentId}</td>
                      <td className="px-3 py-2"><ProgressCell value={s.progress} /></td>
                      <td className={`px-3 py-2 text-[12px] font-semibold tabular-nums ${attendanceClass(s.attendance)}`}>{s.attendance}%</td>
                      <td className="px-3 py-2"><Status value={s.status} /></td>
                      <td className="px-3 py-2"><Performance value={s.performance} /></td>
                      <td className="px-3.5 py-2 text-right">
                        <button
                          type="button"
                          onClick={() => (onOpenStudent ? onOpenStudent(s) : setSelected(s))}
                          className="relative after:absolute after:-inset-x-1 after:-inset-y-2 text-[12px] font-medium text-[#0a66d8] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                        >
                          View details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Tablet / mobile cards */}
            <ul className="lg:hidden border-t border-[#eef2f6] p-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {visible.map((s) => (
                <li key={s.id} className={`rounded-lg border border-[#e8eef6] p-3 ${s.status === 'Inactive' ? 'bg-[#fafbfc]' : 'bg-white'}`}>
                  <div className="flex items-start gap-2.5">
                    <InitialsAvatar name={s.name} size="w-8 h-8" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-semibold text-[#0f172a] leading-tight truncate">{s.name}</p>
                      <p className="text-[10.5px] text-[#64748b] truncate">{s.email}</p>
                      <p className="text-[10.5px] text-[#64748b]">{s.studentId}</p>
                    </div>
                    <Status value={s.status} />
                  </div>
                  <div className="mt-2.5 grid grid-cols-[1fr_auto] gap-x-3 items-end">
                    <div>
                      <div className="flex justify-between text-[10.5px] mb-1">
                        <span className="text-[#64748b]">Progress</span>
                        <span className="font-semibold text-[#0f172a]">{s.progress}%</span>
                      </div>
                      <ProgressBar value={s.progress} tone={s.progress < 60 ? 'bg-[#ef4444]' : 'bg-[#0a66d8]'} />
                    </div>
                    <div className="text-right">
                      <p className="text-[10.5px] text-[#64748b]">Attendance</p>
                      <p className={`text-[12.5px] font-semibold leading-tight ${attendanceClass(s.attendance)}`}>{s.attendance}%</p>
                    </div>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-[#f1f5f9] flex items-center justify-between gap-2">
                    <Performance value={s.performance} />
                    <button
                      type="button"
                      onClick={() => (onOpenStudent ? onOpenStudent(s) : setSelected(s))}
                      className="relative after:absolute after:-inset-x-1 after:-inset-y-2 text-[12px] font-medium text-[#0a66d8] hover:underline underline-offset-4 cursor-pointer"
                    >
                      View details
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}

        {/* Footer */}
        <div className="px-3.5 py-2.5 border-t border-[#eef2f6] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-[11.5px] text-[#475569]">
            {filtered.length === 0
              ? `Showing 0 of ${roster.length} students`
              : `Showing ${from}–${to} of ${filtered.length}${filtered.length !== roster.length ? ` (filtered from ${roster.length})` : ''} students`}
          </p>
          {pages > 1 && <Pagination page={current} pages={pages} onChange={setPage} />}
        </div>
      </Card>

      <StudentDetailsModal student={selected} onClose={() => setSelected(null)} notify={notify} />
    </div>
  );
}
