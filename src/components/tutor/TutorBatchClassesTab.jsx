import React, { useMemo, useState } from 'react';
import { Search, ChevronDown, Video, PlayCircle, Pencil, Trash2, Copy, Link2, Radio, CalendarDays, Clock3, Users, BookOpen } from 'lucide-react';
import { getBatchClasses, CLASS_DEMO_TODAY } from './tutorMockData';
import { Card, InitialsAvatar, Modal, PrimaryButton, SecondaryButton, EmptyState, Field, inputClass } from './TutorUI';

/* Batches → Classes tab (UI only, local mock data). */

const PAGE_SIZE = 6;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const INSTRUCTORS = ['Dr. Patel, RN', 'Dr. Chen, MD', 'Dr. Sarah Jenkins', 'Maya Thomas'];
const SUBJECTS = ['Clinical judgment', 'Pharmacology', 'Management of care', 'Medical-surgical', 'Safety & infection control', 'Physiological adaptation', 'Psychosocial integrity', 'NCLEX practice'];
const DURATIONS = [45, 60, 90, 120];

const STATUS_STYLE = {
  Upcoming: 'bg-[#e8f1fd] text-[#0a66d8]',
  Live: 'bg-[#fdecec] text-[#dc2626]',
  Completed: 'bg-[#e3f6ec] text-[#15803d]',
};

/* ---------- date helpers (all relative to the demo "today") ---------- */

const dayNumber = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y, m - 1, d) / 86400000;
};
const daysFromToday = (iso) => dayNumber(iso) - dayNumber(CLASS_DEMO_TODAY);

function dateLabel(iso) {
  const diff = daysFromToday(iso);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  const [, m, d] = iso.split('-');
  return `${d} ${MONTHS[Number(m) - 1]}`;
}

function to12h(mins) {
  const h = Math.floor(mins / 60) % 24;
  const m = mins % 60;
  return { text: `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')}`, ampm: h < 12 ? 'AM' : 'PM' };
}

function timeRange(start, duration) {
  const [h, m] = start.split(':').map(Number);
  const a = to12h(h * 60 + m);
  const b = to12h(h * 60 + m + duration);
  return a.ampm === b.ampm ? `${a.text}–${b.text} ${b.ampm} IST` : `${a.text} ${a.ampm}–${b.text} ${b.ampm} IST`;
}
const startTime = (start) => {
  const [h, m] = start.split(':').map(Number);
  const t = to12h(h * 60 + m);
  return `${t.text} ${t.ampm} IST`;
};

const DATE_OPTIONS = {
  upcoming: [
    { value: 'all', label: 'All dates' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'Next 7 days' },
    { value: 'month', label: 'This month' },
  ],
  completed: [
    { value: 'all', label: 'All dates' },
    { value: 'week', label: 'Last 7 days' },
    { value: 'month', label: 'This month' },
  ],
};

function matchesDate(iso, range) {
  const diff = daysFromToday(iso);
  if (range === 'today') return diff === 0;
  if (range === 'week') return Math.abs(diff) <= 7;
  if (range === 'month') return iso.slice(0, 7) === CLASS_DEMO_TODAY.slice(0, 7);
  return true;
}

/* ---------- pieces ---------- */

function StatusPill({ status }) {
  return (
    <span className={`inline-flex items-center gap-1 h-5.5 px-2.5 rounded-full text-[10.5px] font-medium whitespace-nowrap ${STATUS_STYLE[status]}`}>
      {status === 'Live' && <span className="w-1.5 h-1.5 rounded-full bg-[#dc2626] animate-pulse" />}
      {status}
    </span>
  );
}

function PillSelect({ value, onChange, options, label }) {
  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none h-8 pl-3 pr-7 rounded-full bg-[#f4f7fb] border border-[#e3eaf3] text-[11.5px] text-[#334155] focus:outline-none focus:border-[#0a66d8] focus:ring-3 focus:ring-[#0a66d8]/12 cursor-pointer"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 w-3.5 h-3.5 text-[#475569]" />
    </label>
  );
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

const primarySm =
  'inline-flex items-center justify-center gap-1 h-7.5 px-3 rounded-lg bg-[#0a66d8] text-white text-[11.5px] font-medium hover:bg-[#0858bd] transition cursor-pointer whitespace-nowrap';
const liveSm =
  'inline-flex items-center justify-center gap-1 h-7.5 px-3 rounded-lg bg-[#dc2626] text-white text-[11.5px] font-medium hover:bg-[#b91c1c] transition cursor-pointer whitespace-nowrap';
const iconBtn = 'w-7 h-7 rounded-md inline-flex items-center justify-center text-[#64748b] hover:bg-[#eef4fb] hover:text-[#0a66d8] transition cursor-pointer';

/* ---------- modals ---------- */

function InfoRow({ icon: Icon, label, children }) {
  return (
    <div className="flex items-center gap-2 py-1.5">
      <Icon className="w-3.5 h-3.5 text-[#64748b] shrink-0" />
      <span className="text-[11.5px] text-[#64748b] w-20 shrink-0">{label}</span>
      <span className="text-[12px] text-[#0f172a] min-w-0 truncate">{children}</span>
    </div>
  );
}

function ClassDetailsModal({ cls, batch, onClose, onEdit, onDelete, onJoin, notify }) {
  const done = cls?.status === 'Completed';
  return (
    <Modal
      open={!!cls}
      title="Class details"
      onClose={onClose}
      footer={
        cls && (
          <>
            <button type="button" onClick={() => onDelete(cls)} className="relative after:absolute after:-inset-x-1 after:-inset-y-2 mr-auto inline-flex items-center gap-1 text-[12px] font-medium text-[#dc2626] hover:underline underline-offset-4 cursor-pointer">
              <Trash2 className="w-3.5 h-3.5" /> Delete
            </button>
            {!done && <SecondaryButton icon={Pencil} onClick={() => onEdit(cls)}>Edit</SecondaryButton>}
            {done ? (
              <PrimaryButton icon={PlayCircle} onClick={() => onJoin(cls)}>Watch recording</PrimaryButton>
            ) : (
              <PrimaryButton icon={Video} onClick={() => onJoin(cls)}>{cls.status === 'Live' ? 'Join now' : 'Join class'}</PrimaryButton>
            )}
          </>
        )
      }
    >
      {cls && (
        <div>
          <div className="flex items-start gap-2.5">
            <span className="w-9 h-9 rounded-lg bg-[#e8f1fd] flex items-center justify-center shrink-0">
              <Video className="w-4 h-4 text-[#0a66d8]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-semibold text-[#0f172a] leading-tight">{cls.title}</p>
              <p className="text-[11px] text-[#64748b] mt-0.5">{batch.name} · {batch.program}</p>
            </div>
            <StatusPill status={cls.status} />
          </div>
          <div className="mt-3 divide-y divide-[#f1f5f9]">
            <InfoRow icon={BookOpen} label="Subject">{cls.subject}</InfoRow>
            <InfoRow icon={Users} label="Tutor">
              <span className="inline-flex items-center gap-1.5"><InitialsAvatar name={cls.instructor} size="w-5 h-5" text="text-[8px]" /> {cls.instructor}</span>
            </InfoRow>
            <InfoRow icon={CalendarDays} label="Date">{dateLabel(cls.date)} · {cls.date.split('-').reverse().join('/')}</InfoRow>
            <InfoRow icon={Clock3} label="Time">{timeRange(cls.start, cls.duration)} · {cls.duration} min</InfoRow>
            <InfoRow icon={Users} label="Students">
              {done ? `${cls.attended} of ${batch.students} attended` : `${batch.students} students scheduled`}
            </InfoRow>
          </div>
          {!done && (
            <div className="mt-2.5 flex items-center gap-2 rounded-lg bg-[#f4f7fb] px-2.5 py-2">
              <Link2 className="w-3.5 h-3.5 text-[#0a66d8] shrink-0" />
              <span className="flex-1 min-w-0 truncate text-[11.5px] text-[#334155]">{cls.link}</span>
              <button type="button" onClick={() => notify('Meeting link copied (demo)')} className="relative after:absolute after:-inset-x-1 after:-inset-y-2 inline-flex items-center gap-1 text-[11.5px] font-medium text-[#0a66d8] hover:underline underline-offset-4 cursor-pointer">
                <Copy className="w-3 h-3" /> Copy
              </button>
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}

function ClassForm({ open, batch, initial, onClose, onSave }) {
  const [form, setForm] = useState(() =>
    initial
      ? { title: initial.title, subject: initial.subject, instructor: initial.instructor, date: initial.date, start: initial.start, duration: initial.duration }
      : { title: '', subject: SUBJECTS[0], instructor: INSTRUCTORS[0], date: '', start: '15:00', duration: 60 }
  );
  const [error, setError] = useState('');
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: k === 'duration' ? Number(e.target.value) : e.target.value }));

  const submit = () => {
    if (!form.title.trim()) return setError('Add a class title.');
    if (!form.date) return setError('Pick a date for the class.');
    if (daysFromToday(form.date) < 0) return setError('Choose today or a future date.');
    return onSave({ ...form, title: form.title.trim() });
  };

  return (
    <Modal
      open={open}
      title={initial ? `Edit class · ${batch.name}` : `Schedule class · ${batch.name}`}
      onClose={onClose}
      footer={
        <>
          <SecondaryButton onClick={onClose}>Cancel</SecondaryButton>
          <PrimaryButton onClick={submit}>{initial ? 'Save changes' : 'Schedule class'}</PrimaryButton>
        </>
      }
    >
      <Field label="Class title">
        <input className={inputClass} value={form.title} onChange={set('title')} placeholder="e.g. Clinical judgment practice" autoFocus />
      </Field>
      <div className="grid grid-cols-2 gap-2.5">
        <Field label="Subject">
          <select className={`${inputClass} cursor-pointer`} value={form.subject} onChange={set('subject')}>
            {(SUBJECTS.includes(form.subject) ? SUBJECTS : [form.subject, ...SUBJECTS]).map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="Tutor">
          <select className={`${inputClass} cursor-pointer`} value={form.instructor} onChange={set('instructor')}>
            {(INSTRUCTORS.includes(form.instructor) ? INSTRUCTORS : [form.instructor, ...INSTRUCTORS]).map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="Date">
          <input type="date" className={inputClass} value={form.date} min={CLASS_DEMO_TODAY} onChange={set('date')} />
        </Field>
        <Field label="Start time">
          <input type="time" className={inputClass} value={form.start} onChange={set('start')} />
        </Field>
      </div>
      <Field label="Duration">
        <div className="flex gap-1.5">
          {DURATIONS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setForm((f) => ({ ...f, duration: d }))}
              className={`h-8 px-3 rounded-lg text-[12px] font-medium border transition cursor-pointer ${
                form.duration === d ? 'bg-[#e8f1fd] border-[#0a66d8] text-[#0a66d8]' : 'bg-white border-[#e3eaf3] text-[#475569] hover:border-[#bcd5f3]'
              }`}
            >
              {d} min
            </button>
          ))}
        </div>
      </Field>
      <p className="text-[11px] text-[#64748b] -mt-1">All {batch.students} students are invited. A demo meeting link is created automatically.</p>
      {error && <p className="mt-2 text-[11.5px] text-[#dc2626]" role="alert">{error}</p>}
    </Modal>
  );
}

function DeleteModal({ cls, onClose, onConfirm }) {
  return (
    <Modal
      open={!!cls}
      title="Delete class?"
      onClose={onClose}
      footer={
        <>
          <SecondaryButton onClick={onClose}>Cancel</SecondaryButton>
          <button type="button" onClick={() => onConfirm(cls)} className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-lg bg-[#dc2626] text-white text-[13px] font-medium hover:bg-[#b91c1c] transition cursor-pointer">
            <Trash2 className="w-3.5 h-3.5" /> Delete
          </button>
        </>
      }
    >
      {cls && (
        <p className="text-[12.5px] text-[#475569]">
          “{cls.title}” on {dateLabel(cls.date)} will be removed from this batch’s schedule. This is a demo, so nothing is sent to students.
        </p>
      )}
    </Modal>
  );
}

/* ---------- tab ---------- */

export default function TutorBatchClassesTab({ batch, sessions, notify, onNavigate, createOpen, onCloseCreate }) {
  const [list, setList] = useState(() => getBatchClasses(batch, sessions));
  const [view, setView] = useState('upcoming');
  const [status, setStatus] = useState('all');
  const [range, setRange] = useState('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const upcoming = list
    .filter((x) => x.status !== 'Completed')
    .sort((a, b) => (a.status === 'Live' ? -1 : b.status === 'Live' ? 1 : `${a.date}${a.start}`.localeCompare(`${b.date}${b.start}`)));
  const completed = list.filter((x) => x.status === 'Completed').sort((a, b) => `${b.date}${b.start}`.localeCompare(`${a.date}${a.start}`));
  const isUpcoming = view === 'upcoming';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (isUpcoming ? upcoming : completed).filter(
      (x) =>
        (!isUpcoming || status === 'all' || x.status === status) &&
        matchesDate(x.date, range) &&
        (!q || `${x.title} ${x.subject} ${x.instructor}`.toLowerCase().includes(q))
    );
  }, [isUpcoming, upcoming, completed, status, range, query]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const selected = list.find((x) => x.id === selectedId) || null;
  const editing = list.find((x) => x.id === editingId) || null;

  const withReset = (setter) => (v) => {
    setter(v);
    setPage(1);
  };

  const switchView = (v) => {
    setView(v);
    setRange('all');
    setStatus('all');
    setPage(1);
  };

  const join = (x) => {
    if (x.status === 'Completed') notify(`Playing recording of “${x.title}” (demo)`);
    else notify(x.status === 'Live' ? `Joining “${x.title}” classroom (demo)` : `Opening meeting room for “${x.title}” (demo)`);
  };

  const startEdit = (x) => {
    setSelectedId(null);
    setEditingId(x.id);
  };
  const startDelete = (x) => {
    setSelectedId(null);
    setDeleting(x);
  };
  const confirmDelete = (x) => {
    setList((l) => l.filter((y) => y.id !== x.id));
    setDeleting(null);
    notify(`“${x.title}” deleted (demo)`);
  };

  const closeForm = () => {
    setEditingId(null);
    onCloseCreate();
  };
  const save = (form) => {
    if (editing) {
      setList((l) => l.map((y) => (y.id === editing.id ? { ...y, ...form } : y)));
      notify(`“${form.title}” updated (demo)`);
    } else {
      const id = `${batch.id}-new-${Date.now()}`;
      setList((l) => [...l, { id, ...form, status: 'Upcoming', attended: null, link: `https://meet.canopedia.example/${id.slice(-8)}` }]);
      switchView('upcoming');
      notify(`“${form.title}” scheduled for ${dateLabel(form.date)} (demo)`);
    }
    closeForm();
  };

  const action = (x) => {
    if (x.status === 'Completed') {
      return (
        <button type="button" className={primarySm} onClick={() => join(x)}>
          <PlayCircle className="w-3.5 h-3.5" /> Watch recording
        </button>
      );
    }
    return (
      <div className="inline-flex items-center gap-0.5">
        {x.status === 'Live' ? (
          <button type="button" className={liveSm} onClick={() => join(x)}>
            <Radio className="w-3.5 h-3.5" /> Join class
          </button>
        ) : (
          <button type="button" className={primarySm} onClick={() => setSelectedId(x.id)}>
            View class
          </button>
        )}
        <button type="button" className={`${iconBtn} ml-1`} onClick={() => startEdit(x)} aria-label={`Edit ${x.title}`} title="Edit">
          <Pencil className="w-3.5 h-3.5" />
        </button>
        <button type="button" className={`${iconBtn} hover:text-[#dc2626]! hover:bg-[#fdecec]!`} onClick={() => startDelete(x)} aria-label={`Delete ${x.title}`} title="Delete">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  };

  const students = (x) =>
    x.status === 'Completed' ? (
      <>
        <p className="text-[12px] font-medium text-[#0f172a] leading-tight">{x.attended} / {batch.students}</p>
        <p className="text-[10px] text-[#64748b]">Attended</p>
      </>
    ) : (
      <>
        <p className="text-[12px] font-medium text-[#0f172a] leading-tight">{batch.students} students</p>
        <p className="text-[10px] text-[#64748b]">{x.status === 'Live' ? 'In session' : 'Scheduled'}</p>
      </>
    );

  const when = (x) =>
    x.status === 'Completed' ? (
      <>
        <p className="text-[12.5px] font-medium text-[#0f172a] leading-tight">{dateLabel(x.date)}</p>
        <p className="text-[10px] text-[#64748b]">{x.duration} minutes</p>
        <p className="text-[10px] text-[#64748b]">{startTime(x.start)}</p>
      </>
    ) : (
      <>
        <p className={`text-[12.5px] font-medium leading-tight ${x.status === 'Live' ? 'text-[#dc2626]' : 'text-[#0f172a]'}`}>{x.status === 'Live' ? 'Now' : dateLabel(x.date)}</p>
        <p className="text-[10px] text-[#64748b]">{timeRange(x.start, x.duration)}</p>
      </>
    );

  const liveCount = upcoming.filter((x) => x.status === 'Live').length;

  return (
    <div>
      {/* Heading */}
      <div className="flex items-end justify-between gap-2.5 mb-3">
        <div>
          <h2 className="text-[17px] font-semibold text-[#0f172a] leading-tight">Live classes</h2>
          <p className="text-[11.5px] text-[#475569] mt-0.5">
            {liveCount ? `${liveCount} live now · ` : ''}
            {upcoming.length - liveCount} upcoming · {completed.length} completed sessions
          </p>
        </div>
        <button type="button" onClick={() => onNavigate?.('schedule')} className="relative after:absolute after:-inset-x-1 after:-inset-y-2 text-[12px] font-medium text-[#0a66d8] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap">
          View full schedule
        </button>
      </div>

      <Card className="overflow-hidden">
        {/* Toolbar */}
        <div className="px-3.5 py-2.5 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div className="flex gap-1.5" role="tablist" aria-label="Class lists">
            {[
              ['upcoming', `Upcoming (${upcoming.length})`],
              ['completed', `Completed (${completed.length})`],
            ].map(([v, label]) => (
              <button
                key={v}
                type="button"
                role="tab"
                aria-selected={view === v}
                onClick={() => switchView(v)}
                className={`h-8 px-4 rounded-lg text-[12px] font-medium transition cursor-pointer ${
                  view === v ? 'bg-[#e8f1fd] text-[#0a66d8]' : 'text-[#64748b] hover:text-[#0f172a] hover:bg-[#f4f7fb]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {isUpcoming && (
              <PillSelect
                label="Filter by status"
                value={status}
                onChange={withReset(setStatus)}
                options={[
                  { value: 'all', label: 'All statuses' },
                  { value: 'Live', label: 'Live' },
                  { value: 'Upcoming', label: 'Upcoming' },
                ]}
              />
            )}
            <PillSelect label="Filter by date" value={range} onChange={withReset(setRange)} options={DATE_OPTIONS[view]} />
            <div className="relative flex-1 min-w-40 md:w-52 md:flex-none">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#64748b] pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => withReset(setQuery)(e.target.value)}
                placeholder="Search classes"
                aria-label="Search classes"
                className="w-full h-8 pl-8.5 pr-3 rounded-full bg-[#f4f7fb] border border-[#e3eaf3] text-[12px] text-[#0f172a] placeholder:text-[#64748b] focus:outline-none focus:bg-white focus:border-[#0a66d8] focus:ring-3 focus:ring-[#0a66d8]/12 transition"
              />
            </div>
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="border-t border-[#eef2f6]">
            <EmptyState
              title={isUpcoming ? 'No upcoming classes' : 'No past classes'}
              body={query || range !== 'all' || status !== 'all' ? 'Try a different search or filter.' : isUpcoming ? 'Use “Schedule class” to add one.' : 'Completed classes will appear here.'}
            />
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden lg:block">
              <table className="w-full text-left">
                <thead className="bg-[#f6f9fc] border-y border-[#eef2f6] text-[11px] text-[#475569]">
                  <tr>
                    <th className="px-3.5 py-2 font-medium">Class</th>
                    <th className="px-3 py-2 font-medium">Date &amp; time</th>
                    <th className="px-3 py-2 font-medium">Instructor</th>
                    <th className="px-3 py-2 font-medium">Students</th>
                    <th className="px-3 py-2 font-medium">Status</th>
                    <th className="px-3.5 py-2 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f1f5f9]">
                  {visible.map((x) => (
                    <tr key={x.id} className={`hover:bg-[#f9fbfe] transition ${x.status === 'Live' ? 'bg-[#fffafa]' : ''}`}>
                      <td className="px-3.5 py-2.5">
                        <button type="button" onClick={() => setSelectedId(x.id)} className="text-left cursor-pointer group">
                          <p className="text-[12.5px] font-medium text-[#0f172a] leading-tight group-hover:text-[#0a66d8]">{x.title}</p>
                          <p className="text-[10.5px] text-[#64748b]">{batch.name} · {x.subject}</p>
                        </button>
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap">{when(x)}</td>
                      <td className="px-3 py-2.5 text-[12px] text-[#0f172a] whitespace-nowrap">{x.instructor}</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">{students(x)}</td>
                      <td className="px-3 py-2.5"><StatusPill status={x.status} /></td>
                      <td className="px-3.5 py-2.5">{action(x)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Tablet / mobile cards */}
            <ul className="lg:hidden border-t border-[#eef2f6] p-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {visible.map((x) => (
                <li
                  key={x.id}
                  className={`rounded-lg border bg-white p-3 border-l-[3px] ${
                    x.status === 'Live' ? 'border-[#f5c2c2] border-l-[#dc2626]' : x.status === 'Upcoming' ? 'border-[#e8eef6] border-l-[#0a66d8]' : 'border-[#e8eef6] border-l-[#22c55e]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <button type="button" onClick={() => setSelectedId(x.id)} className="min-w-0 text-left cursor-pointer">
                      <p className="text-[12.5px] font-semibold text-[#0f172a] leading-tight">{x.title}</p>
                      <p className="text-[10.5px] text-[#64748b] truncate">{batch.name} · {x.subject}</p>
                    </button>
                    <StatusPill status={x.status} />
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <div>{when(x)}</div>
                    <div>{students(x)}</div>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-[#f1f5f9] flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-[#334155] min-w-0">
                      <InitialsAvatar name={x.instructor} size="w-5 h-5" text="text-[8px]" />
                      <span className="truncate">{x.instructor}</span>
                    </span>
                    {action(x)}
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}

        {/* Footer */}
        <div className="px-3.5 py-2.5 border-t border-[#eef2f6] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-[11.5px] text-[#475569]">
            Showing {visible.length} of {filtered.length} {isUpcoming ? 'upcoming' : 'completed'} session{filtered.length === 1 ? '' : 's'}
          </p>
          {pages > 1 && <Pagination page={current} pages={pages} onChange={setPage} />}
        </div>
      </Card>

      <ClassDetailsModal cls={selected} batch={batch} onClose={() => setSelectedId(null)} onEdit={startEdit} onDelete={startDelete} onJoin={join} notify={notify} />
      <ClassForm key={editingId || (createOpen ? 'new' : 'closed')} open={createOpen || !!editing} initial={editing} batch={batch} onClose={closeForm} onSave={save} />
      <DeleteModal cls={deleting} onClose={() => setDeleting(null)} onConfirm={confirmDelete} />
    </div>
  );
}
