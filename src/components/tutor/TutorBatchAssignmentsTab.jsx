import React, { useMemo, useState } from 'react';
import { Search, ChevronDown, ClipboardList, CircleCheck, TriangleAlert, CircleDot, Clock3, EyeOff, CalendarDays, Send, Users, Inbox } from 'lucide-react';
import { getBatchAssignments, getBatchRoster } from './tutorMockData';
import { Card, InitialsAvatar, ProgressBar, Modal, PrimaryButton, SecondaryButton, EmptyState, Field, inputClass } from './TutorUI';

/* Batches → Assignments tab (UI only, local mock data). */

const PAGE_SIZE = 6;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const STATUS_OPTIONS = [
  { value: 'all', label: 'All statuses' },
  { value: 'Active', label: 'Active' },
  { value: 'Completed', label: 'Completed' },
  { value: 'Overdue', label: 'Overdue' },
];

const STATUS_STYLE = {
  Active: { cls: 'bg-[#e3f6ec] text-[#15803d]', icon: CircleCheck },
  Completed: { cls: 'bg-[#e8f1fd] text-[#0a66d8]', icon: CircleDot },
  Overdue: { cls: 'bg-[#fdecec] text-[#dc2626]', icon: TriangleAlert },
  Draft: { cls: 'bg-[#fff3e0] text-[#c2700c]', icon: Clock3 },
};

/** Late submissions are accepted for 2 days after the due date. */
function deadlineOf(due) {
  const [d, m] = due.split(' ');
  const day = Number(d);
  if (!day) return '—';
  return `${String(Math.min(day + 2, 28)).padStart(2, '0')} ${m}`;
}

/* ---------- pieces ---------- */

function StatusPill({ status }) {
  const { cls, icon: Icon } = STATUS_STYLE[status];
  return (
    <span className={`inline-flex items-center gap-1 h-5.5 px-2 rounded-full text-[10.5px] font-medium whitespace-nowrap ${cls}`}>
      <Icon className="w-3 h-3" />
      {status}
    </span>
  );
}

function LateTag({ late }) {
  if (!late) return <span className="text-[12px] text-[#94a3b8]">—</span>;
  return (
    <span className="inline-flex items-center gap-1 h-5.5 px-2 rounded-full bg-[#fdecec] text-[#dc2626] text-[10.5px] font-medium whitespace-nowrap">
      <TriangleAlert className="w-3 h-3" />
      {late} late
    </span>
  );
}

function SubmissionCell({ a }) {
  const pending = a.total - a.submitted;
  return (
    <div className="w-36">
      <p className="text-[11.5px] text-[#0f172a]">
        <span className="font-semibold">{a.submitted} / {a.total}</span> submitted
      </p>
      <div className="mt-1">
        <ProgressBar value={(a.submitted / a.total) * 100} tone={a.status === 'Overdue' ? 'bg-[#ef4444]' : 'bg-[#0a66d8]'} />
      </div>
      <p className="mt-0.5 text-[10px] text-[#64748b]">{a.status === 'Draft' ? 'Not published' : pending ? `${pending} pending` : 'All submitted'}</p>
    </div>
  );
}

function AssignmentIcon() {
  return (
    <span className="w-8 h-8 rounded-lg bg-[#fff3e0] flex items-center justify-center shrink-0">
      <ClipboardList className="w-4 h-4 text-[#c2700c]" />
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

function OverviewTile({ icon: Icon, value, label, tone }) {
  return (
    <div className="rounded-xl bg-white border border-[#e8eef6] px-3 py-2.5 flex items-center gap-2.5">
      <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${tone}`}>
        <Icon className="w-4 h-4" />
      </span>
      <div className="min-w-0">
        <p className="text-[15px] font-semibold text-[#0f172a] leading-tight">{value}</p>
        <p className="text-[10.5px] text-[#64748b] truncate">{label}</p>
      </div>
    </div>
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

const outlineBtn =
  'inline-flex items-center justify-center h-8 px-3 rounded-lg border border-[#cfe0f6] bg-white text-[12px] font-medium text-[#0a66d8] hover:bg-[#f2f7fe] transition cursor-pointer whitespace-nowrap';

/* ---------- modals ---------- */

function DetailItem({ label, value, sub }) {
  return (
    <div className="rounded-lg bg-[#f4f7fb] px-2.5 py-2">
      <p className="text-[10px] text-[#64748b]">{label}</p>
      <p className="text-[12.5px] font-medium text-[#0f172a] leading-tight">{value}</p>
      {sub && <p className="text-[10px] text-[#64748b]">{sub}</p>}
    </div>
  );
}

function AssignmentDetailsModal({ assignment: a, batch, onClose, notify, onEdit }) {
  const roster = getBatchRoster(batch);
  const pending = a ? a.total - a.submitted : 0;
  const pendingNames = a ? roster.slice(roster.length - pending).map((s) => s.name) : [];

  let footer;
  if (a?.status === 'Draft') {
    footer = (
      <>
        <SecondaryButton onClick={onClose}>Close</SecondaryButton>
        <PrimaryButton onClick={() => onEdit(a)}>Continue editing</PrimaryButton>
      </>
    );
  } else if (a) {
    footer = (
      <>
        <SecondaryButton onClick={onClose}>Close</SecondaryButton>
        <PrimaryButton
          onClick={() => {
            notify(a.toReview ? `Opening ${a.toReview} submissions to review (demo)` : `Opening “${a.title}” submissions (demo)`);
            onClose();
          }}
        >
          {a.toReview ? `Review submissions (${a.toReview})` : 'Open submissions'}
        </PrimaryButton>
      </>
    );
  }

  return (
    <Modal open={!!a} title="Assignment details" onClose={onClose} footer={footer}>
      {a && (
        <div>
          <div className="flex items-start gap-2.5">
            <AssignmentIcon />
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-semibold text-[#0f172a] leading-tight">{a.title}</p>
              <p className="text-[11px] text-[#0a66d8] mt-0.5">{a.subject} · {a.type}</p>
            </div>
            <StatusPill status={a.status} />
          </div>
          <p className="mt-2.5 text-[12px] text-[#475569] leading-relaxed">{a.description}</p>

          <div className="mt-3 grid grid-cols-3 gap-2">
            <DetailItem label="Assigned" value={a.assigned} />
            <DetailItem label="Due" value={a.due} sub={a.dueTime} />
            <DetailItem label="Late until" value={deadlineOf(a.due)} sub={a.dueTime} />
          </div>

          {a.status !== 'Draft' && (
            <div className="mt-3 rounded-lg border border-[#e8eef6] p-3">
              <div className="flex items-end justify-between gap-2">
                <div>
                  <p className="text-[10.5px] text-[#64748b]">Submissions</p>
                  <p className="text-[17px] font-semibold text-[#0f172a] leading-tight">
                    {a.submitted} <span className="text-[12px] font-normal text-[#64748b]">/ {a.total} students</span>
                  </p>
                </div>
                <p className="text-[12px] font-semibold text-[#0a66d8]">{Math.round((a.submitted / a.total) * 100)}%</p>
              </div>
              <div className="mt-1.5">
                <ProgressBar value={(a.submitted / a.total) * 100} tone={a.status === 'Overdue' ? 'bg-[#ef4444]' : 'bg-[#0a66d8]'} />
              </div>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px]">
                <span className="text-[#475569]">Pending <b className="text-[#0f172a]">{pending}</b></span>
                <span className="text-[#475569]">Awaiting review <b className="text-[#0f172a]">{a.toReview}</b></span>
                <span className="text-[#475569]">Late <b className={a.late ? 'text-[#dc2626]' : 'text-[#0f172a]'}>{a.late}</b></span>
              </div>

              {pending > 0 && (
                <div className="mt-2.5 pt-2.5 border-t border-[#f1f5f9]">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-medium text-[#334155]">Not submitted yet</p>
                    <button
                      type="button"
                      onClick={() => notify(`Reminder sent to ${pending} student${pending > 1 ? 's' : ''} (demo)`)}
                      className="relative after:absolute after:-inset-x-1 after:-inset-y-2 inline-flex items-center gap-1 text-[11.5px] font-medium text-[#0a66d8] hover:underline underline-offset-4 cursor-pointer"
                    >
                      <Send className="w-3 h-3" /> Send reminder
                    </button>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {pendingNames.slice(0, 6).map((n) => (
                      <span key={n} className="inline-flex items-center gap-1.5 h-6 pl-0.5 pr-2 rounded-full bg-[#f4f7fb] text-[11px] text-[#334155]">
                        <InitialsAvatar name={n} size="w-5 h-5" text="text-[8px]" />
                        {n}
                      </span>
                    ))}
                    {pendingNames.length > 6 && <span className="h-6 px-2 inline-flex items-center rounded-full bg-[#f4f7fb] text-[11px] text-[#64748b]">+{pendingNames.length - 6} more</span>}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}

function BatchSubmissionsModal({ open, batch, list, onClose, notify }) {
  const roster = getBatchRoster(batch);
  const published = list.filter((a) => a.status !== 'Draft');
  // A recent-activity feed built from the mock roster and the newest published assignments.
  const feed = published.slice(0, 4).flatMap((a, ai) =>
    roster.slice(ai * 2, ai * 2 + 2).map((s, si) => ({
      id: `${a.id}-${s.id}`,
      student: s.name,
      assignment: a.title,
      when: `${ai * 5 + si * 2 + 1}h ago`,
      state: a.toReview > si ? 'Needs review' : a.late > si ? 'Late' : 'Reviewed',
    }))
  );
  const STATE = { 'Needs review': 'text-[#0a66d8] bg-[#e8f1fd]', Late: 'text-[#dc2626] bg-[#fdecec]', Reviewed: 'text-[#15803d] bg-[#e3f6ec]' };

  return (
    <Modal
      open={open}
      title={`All submissions · ${batch.name}`}
      onClose={onClose}
      footer={<SecondaryButton onClick={onClose}>Close</SecondaryButton>}
    >
      <ul className="divide-y divide-[#f1f5f9] -mt-1">
        {feed.map((f) => (
          <li key={f.id} className="py-2 flex items-center gap-2.5">
            <InitialsAvatar name={f.student} size="w-7 h-7" text="text-[10px]" />
            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-medium text-[#0f172a] truncate">{f.student}</p>
              <p className="text-[10.5px] text-[#64748b] truncate">{f.assignment} · {f.when}</p>
            </div>
            {f.state === 'Needs review' ? (
              <button
                type="button"
                onClick={() => notify(`Opening ${f.student}’s submission (demo)`)}
                className={`h-6 px-2 rounded-full text-[10.5px] font-medium cursor-pointer hover:brightness-95 ${STATE[f.state]}`}
              >
                Review
              </button>
            ) : (
              <span className={`h-6 px-2 inline-flex items-center rounded-full text-[10.5px] font-medium ${STATE[f.state]}`}>{f.state}</span>
            )}
          </li>
        ))}
      </ul>
    </Modal>
  );
}

const SUBJECTS = ['Clinical judgment', 'Pharmacology', 'Management of care', 'Medical-surgical', 'Safety & infection control', 'Psychosocial integrity', 'Maternity', 'Pediatrics'];
const TYPES = ['Worksheet', 'Quiz', 'Case study', 'Essay', 'Assessment', 'Reflection'];

function CreateAssignmentForm({ open, batch, initial, onClose, onCreate }) {
  // `initial` is set when continuing a draft; otherwise the form starts empty.
  const [form, setForm] = useState(() =>
    initial
      ? {
          title: initial.title,
          description: initial.description === 'No description added.' ? '' : initial.description,
          subject: SUBJECTS.includes(initial.subject) ? initial.subject : SUBJECTS[0],
          type: TYPES.includes(initial.type) ? initial.type : TYPES[0],
          due: initial.dueIso || '',
          time: initial.timeRaw || '23:59',
        }
      : { title: '', description: '', subject: SUBJECTS[0], type: TYPES[0], due: '', time: '23:59' }
  );
  const [error, setError] = useState('');
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (status) => {
    if (!form.title.trim()) {
      setError('Add a title for the assignment.');
      return;
    }
    if (status !== 'Draft' && !form.due) {
      setError('Pick a due date before publishing.');
      return;
    }
    onCreate(form, status);
  };

  return (
    <Modal
      open={open}
      title={initial ? `Edit draft · ${batch.name}` : `Create assignment · ${batch.name}`}
      onClose={onClose}
      footer={
        <>
          <SecondaryButton onClick={() => submit('Draft')}>Save draft</SecondaryButton>
          <PrimaryButton onClick={() => submit('Active')}>Publish</PrimaryButton>
        </>
      }
    >
      <Field label="Title">
        <input className={inputClass} value={form.title} onChange={set('title')} placeholder="e.g. Clinical judgment worksheet" autoFocus />
      </Field>
      <Field label="Description">
        <textarea
          className={`${inputClass} h-auto py-2 resize-none`}
          rows={2}
          value={form.description}
          onChange={set('description')}
          placeholder="What should students do?"
        />
      </Field>
      <div className="grid grid-cols-2 gap-2.5">
        <Field label="Subject">
          <select className={`${inputClass} cursor-pointer`} value={form.subject} onChange={set('subject')}>
            {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="Type">
          <select className={`${inputClass} cursor-pointer`} value={form.type} onChange={set('type')}>
            {TYPES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="Due date">
          <input type="date" className={inputClass} value={form.due} onChange={set('due')} />
        </Field>
        <Field label="Due time">
          <input type="time" className={inputClass} value={form.time} onChange={set('time')} />
        </Field>
      </div>
      <p className="text-[11px] text-[#64748b] -mt-1">Assigned to all {batch.students} students. Late submissions are accepted for 2 days.</p>
      {error && <p className="mt-2 text-[11.5px] text-[#dc2626]" role="alert">{error}</p>}
    </Modal>
  );
}

function formatDue(iso) {
  if (!iso) return '—';
  const [, m, d] = iso.split('-');
  return `${d} ${MONTHS[Number(m) - 1]}`;
}
function formatTime(t) {
  const [h, m] = t.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

/* ---------- drafts list ---------- */

function LastEdited({ edited }) {
  return (
    <div className="whitespace-nowrap">
      <p className="text-[12.5px] font-medium text-[#0f172a] leading-tight">{edited?.day || '—'}</p>
      <p className="text-[10px] text-[#64748b]">{edited?.time || ''}</p>
    </div>
  );
}

function Visibility() {
  return (
    <div>
      <p className="text-[11.5px] font-medium text-[#0f172a] leading-tight">Not visible to students</p>
      <p className="text-[10px] text-[#64748b]">No submissions</p>
    </div>
  );
}

function DraftList({ drafts, onOpen, action }) {
  return (
    <>
      {/* Desktop table */}
      <div className="hidden lg:block">
        <table className="w-full text-left">
          <thead className="bg-[#f6f9fc] border-b border-[#eef2f6] text-[11px] text-[#475569]">
            <tr>
              <th className="px-3.5 py-2 font-medium">Assignment</th>
              <th className="px-3 py-2 font-medium">Status</th>
              <th className="px-3 py-2 font-medium">Last edited</th>
              <th className="px-3 py-2 font-medium">Visibility</th>
              <th className="px-3.5 py-2 font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f1f5f9]">
            {drafts.map((a) => (
              <tr key={a.id} className="hover:bg-[#f9fbfe] transition">
                <td className="px-3.5 py-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ClipboardList className="w-4 h-4 text-[#c2700c] shrink-0" />
                    <button
                      type="button"
                      onClick={() => onOpen(a)}
                      className="text-[12.5px] font-medium text-[#0f172a] hover:text-[#0a66d8] cursor-pointer text-left truncate"
                      title={`${a.subject} · ${a.type}`}
                    >
                      {a.title}
                    </button>
                  </div>
                </td>
                <td className="px-3 py-2.5"><StatusPill status="Draft" /></td>
                <td className="px-3 py-2.5"><LastEdited edited={a.edited} /></td>
                <td className="px-3 py-2.5"><Visibility /></td>
                <td className="px-3.5 py-2.5">{action(a)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tablet / mobile cards */}
      <ul className="lg:hidden p-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
        {drafts.map((a) => (
          <li key={a.id} className="rounded-lg border border-[#e8eef6] bg-white p-3">
            <div className="flex items-start gap-2.5">
              <ClipboardList className="w-4 h-4 text-[#c2700c] shrink-0 mt-0.5" />
              <button type="button" onClick={() => onOpen(a)} className="min-w-0 flex-1 text-left cursor-pointer">
                <p className="text-[12.5px] font-semibold text-[#0f172a] leading-tight">{a.title}</p>
                <p className="text-[10.5px] text-[#0a66d8] truncate">{a.subject} · {a.type}</p>
              </button>
              <StatusPill status="Draft" />
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <div>
                <p className="text-[10px] text-[#64748b] mb-0.5">Last edited</p>
                <p className="text-[11.5px] font-medium text-[#0f172a]">{a.edited?.day || '—'} <span className="font-normal text-[#64748b]">· {a.edited?.time}</span></p>
              </div>
              <div>
                <p className="text-[10px] text-[#64748b] mb-0.5">Visibility</p>
                <p className="text-[11.5px] font-medium text-[#0f172a] inline-flex items-center gap-1"><EyeOff className="w-3 h-3 text-[#64748b]" /> Not visible</p>
              </div>
            </div>
            <div className="mt-2.5 pt-2 border-t border-[#f1f5f9] flex justify-end">{action(a)}</div>
          </li>
        ))}
      </ul>
    </>
  );
}

/* ---------- tab ---------- */

export default function TutorBatchAssignmentsTab({ batch, count, notify, createOpen, onOpenCreate, onCloseCreate, onEditDraft }) {
  const [list, setList] = useState(() => getBatchAssignments(batch, count));
  const [view, setView] = useState('Published');
  const [status, setStatus] = useState('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState(null);
  const [allOpen, setAllOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const isDrafts = view === 'Drafts';

  const published = list.filter((a) => a.status !== 'Draft');
  const drafts = list.filter((a) => a.status === 'Draft');
  const awaiting = published.reduce((n, a) => n + a.toReview, 0);
  const submitted = published.reduce((n, a) => n + a.submitted, 0);
  const expected = published.reduce((n, a) => n + a.total, 0);
  const pending = expected - submitted;
  const late = published.reduce((n, a) => n + a.late, 0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = view === 'Drafts' ? drafts : published;
    return base.filter(
      (a) => (view === 'Drafts' || status === 'all' || a.status === status) && (!q || `${a.title} ${a.subject} ${a.description}`.toLowerCase().includes(q))
    );
  }, [view, status, query, drafts, published]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const selected = list.find((a) => a.id === selectedId) || null;

  const withReset = (setter) => (v) => {
    setter(v);
    setPage(1);
  };

  const editing = list.find((a) => a.id === editingId) || null;

  const startEdit = (a) => {
    setSelectedId(null);
    // Drafts open in the full-page editor when the board provides it; otherwise in the pop-up form.
    if (onEditDraft && a.status === 'Draft') {
      onEditDraft(a, { save, remove: (id) => setList((l) => l.filter((x) => x.id !== id)) });
      return;
    }
    setEditingId(a.id);
  };

  const closeForm = () => {
    setEditingId(null);
    onCloseCreate();
  };

  // Saves a new assignment, or updates the draft being edited.
  const save = (form, newStatus) => {
    const now = new Date();
    const item = {
      id: form.id || (editing ? editing.id : `${batch.id}-new-${now.getTime()}`),
      dueIso: form.due,
      timeRaw: form.time || '23:59',
      edited: { day: 'Today', time: formatTime(`${now.getHours()}:${now.getMinutes()}`) },
      title: form.title.trim(),
      description: form.description.trim() || 'No description added.',
      subject: form.subject,
      type: form.type,
      assigned: newStatus === 'Draft' ? '—' : 'Today',
      due: formatDue(form.due),
      dueTime: formatTime(form.time || '23:59'),
      submitted: 0,
      total: batch.students,
      late: 0,
      toReview: 0,
      status: newStatus,
    };
    // Edited drafts move to the top, as the most recently edited.
    setList((l) => [item, ...l.filter((x) => x.id !== item.id)]);
    setView(newStatus === 'Draft' ? 'Drafts' : 'Published');
    setStatus('all');
    setQuery('');
    setPage(1);
    closeForm();
    notify(newStatus === 'Draft' ? `Draft “${item.title}” saved (demo)` : `“${item.title}” published to ${batch.name} (demo)`);
  };

  const rowAction = (a) =>
    a.status === 'Draft' ? (
      <button type="button" className={outlineBtn} onClick={() => startEdit(a)}>
        Continue editing
      </button>
    ) : (
      <button type="button" className={outlineBtn} onClick={() => setSelectedId(a.id)}>
        View submissions
      </button>
    );

  return (
    <div>
      {/* Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2.5 mb-3">
        <div>
          <h2 className="text-[17px] font-semibold text-[#0f172a] leading-tight">Assignments</h2>
          <p className="text-[11.5px] text-[#475569] mt-0.5">
            {isDrafts
              ? `${drafts.length} draft${drafts.length === 1 ? '' : 's'} · Not visible to students`
              : `${list.length} assignments · ${awaiting} submission${awaiting === 1 ? '' : 's'} awaiting review`}
          </p>
        </div>
        {!isDrafts && (
          <button type="button" className={`${outlineBtn} self-start sm:self-auto`} onClick={() => setAllOpen(true)}>
            View all batch submissions
          </button>
        )}
      </div>

      {/* Submission overview (published work only) */}
      <div className={`grid grid-cols-2 lg:grid-cols-4 gap-2 mb-3 ${isDrafts ? 'hidden' : ''}`} aria-label="Submission overview">
        <OverviewTile icon={Inbox} value={`${submitted} / ${expected}`} label={`Submitted · ${expected ? Math.round((submitted / expected) * 100) : 0}%`} tone="bg-[#e8f1fd] text-[#0a66d8]" />
        <OverviewTile icon={Clock3} value={pending} label="Pending" tone="bg-[#fff3e0] text-[#c2700c]" />
        <OverviewTile icon={Users} value={awaiting} label="To review" tone="bg-[#f1ecfd] text-[#7c3aed]" />
        <OverviewTile icon={TriangleAlert} value={late} label="Late" tone="bg-[#fdecec] text-[#dc2626]" />
      </div>

      <Card className="overflow-hidden">
        {/* Toolbar */}
        <div className="px-3.5 pt-2 flex flex-col md:flex-row md:items-center md:justify-between gap-2 border-b border-[#eef2f6]">
          <div className="flex gap-4" role="tablist" aria-label="Assignment lists">
            {['Published', 'Drafts'].map((v) => (
              <button
                key={v}
                type="button"
                role="tab"
                aria-selected={view === v}
                onClick={() => {
                  setView(v);
                  setPage(1);
                }}
                className={`h-9 px-4 -mb-px border-b-2 text-[12.5px] font-medium transition cursor-pointer ${
                  view === v ? 'border-[#0a66d8] text-[#0a66d8]' : 'border-transparent text-[#64748b] hover:text-[#0f172a]'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5 pb-2 md:pb-0">
            {view === 'Published' && <PillSelect label="Filter by status" value={status} onChange={withReset(setStatus)} options={STATUS_OPTIONS} />}
            <div className="relative flex-1 md:w-60">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#64748b] pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => withReset(setQuery)(e.target.value)}
                placeholder="Search assignments"
                aria-label="Search assignments"
                className="w-full h-8 pl-8.5 pr-3 rounded-full bg-[#f4f7fb] border border-[#e3eaf3] text-[12px] text-[#0f172a] placeholder:text-[#64748b] focus:outline-none focus:bg-white focus:border-[#0a66d8] focus:ring-3 focus:ring-[#0a66d8]/12 transition"
              />
            </div>
          </div>
        </div>

        {visible.length === 0 ? (
          view === 'Drafts' && !query ? (
            <div className="py-6 flex flex-col items-center gap-2">
              <EmptyState title="No drafts" body="Save an assignment as a draft to publish it later." />
              <button type="button" className={outlineBtn} onClick={onOpenCreate}>Create assignment</button>
            </div>
          ) : (
            <EmptyState title="No assignments found" body="Try a different search or status." />
          )
        ) : (
          isDrafts ? (
            <DraftList drafts={visible} onOpen={(a) => setSelectedId(a.id)} action={rowAction} />
          ) : (
          <>
            {/* Desktop table */}
            <div className="hidden lg:block">
              <table className="w-full text-left">
                <thead className="bg-[#f6f9fc] border-b border-[#eef2f6] text-[11px] text-[#475569]">
                  <tr>
                    <th className="px-3.5 py-2 font-medium">Assignment</th>
                    <th className="px-3 py-2 font-medium">Due date</th>
                    <th className="px-3 py-2 font-medium">Status</th>
                    <th className="px-3 py-2 font-medium">Submissions</th>
                    <th className="hidden xl:table-cell px-3 py-2 font-medium">Late submissions</th>
                    <th className="px-3.5 py-2 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f1f5f9]">
                  {visible.map((a) => (
                    <tr key={a.id} className="hover:bg-[#f9fbfe] transition">
                      <td className="px-3.5 py-2.5">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <AssignmentIcon />
                          <div className="min-w-0">
                            <button
                              type="button"
                              onClick={() => setSelectedId(a.id)}
                              className="text-[12.5px] font-medium text-[#0f172a] leading-tight hover:text-[#0a66d8] cursor-pointer text-left"
                            >
                              {a.title}
                            </button>
                            <p className="text-[10.5px] text-[#64748b] truncate max-w-[300px] xl:max-w-[340px]">
                              <span className="text-[#0a66d8]">{a.subject}</span> · {a.description}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        <p className="text-[12.5px] font-medium text-[#0f172a] leading-tight">{a.due}</p>
                        <p className="text-[10px] text-[#64748b]">{a.dueTime} · assigned {a.assigned}</p>
                      </td>
                      <td className="px-3 py-2.5"><StatusPill status={a.status} /></td>
                      <td className="px-3 py-2.5"><SubmissionCell a={a} /></td>
                      <td className="hidden xl:table-cell px-3 py-2.5"><LateTag late={a.late} /></td>
                      <td className="px-3.5 py-2.5 text-right">{rowAction(a)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Tablet / mobile cards */}
            <ul className="lg:hidden p-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {visible.map((a) => (
                <li key={a.id} className="rounded-lg border border-[#e8eef6] bg-white p-3 flex flex-col">
                  <div className="flex items-start gap-2.5">
                    <AssignmentIcon />
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-semibold text-[#0f172a] leading-tight">{a.title}</p>
                      <p className="text-[10.5px] text-[#0a66d8] truncate">{a.subject} · {a.type}</p>
                    </div>
                    <StatusPill status={a.status} />
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#475569] line-clamp-2">{a.description}</p>
                  <div className="mt-2 flex items-center gap-3 text-[10.5px] text-[#64748b]">
                    <span className="inline-flex items-center gap-1"><CalendarDays className="w-3 h-3" /> Due <b className="text-[#0f172a] font-medium">{a.due}</b> · {a.dueTime}</span>
                    <span>Assigned {a.assigned}</span>
                  </div>
                  <div className="mt-2 flex items-end justify-between gap-3">
                    <SubmissionCell a={a} />
                    <LateTag late={a.late} />
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-[#f1f5f9] flex justify-end mt-auto">{rowAction(a)}</div>
                </li>
              ))}
            </ul>
          </>
          )
        )}

        {/* Footer */}
        <div className="px-3.5 py-2.5 border-t border-[#eef2f6] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-[11.5px] text-[#475569]">
            {isDrafts
              ? `${filtered.length} draft${filtered.length === 1 ? '' : 's'} · Publish when ready for your students`
              : `Showing ${visible.length} of ${filtered.length} assignments`}
          </p>
          {pages > 1 && <Pagination page={current} pages={pages} onChange={setPage} />}
        </div>
      </Card>

      <AssignmentDetailsModal assignment={selected} batch={batch} onClose={() => setSelectedId(null)} notify={notify} onEdit={startEdit} />
      <BatchSubmissionsModal open={allOpen} batch={batch} list={list} onClose={() => setAllOpen(false)} notify={notify} />
      <CreateAssignmentForm
        key={editingId || (createOpen ? 'new' : 'closed')}
        open={createOpen || !!editing}
        initial={editing}
        batch={batch}
        onClose={closeForm}
        onCreate={save}
      />
    </div>
  );
}
