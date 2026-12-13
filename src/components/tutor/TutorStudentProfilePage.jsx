import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChartColumnIncreasing,
  CalendarCheck2,
  Clock3,
  ClipboardList,
  Cross,
  Pill,
  BookOpen,
  CircleHelp,
  CircleCheck,
  TriangleAlert,
  FileText,
} from 'lucide-react';
import { getStudentProfile } from './tutorMockData';
import { Card, InitialsAvatar, ProgressBar, Modal, PrimaryButton, SecondaryButton, EmptyState, inputClass } from './TutorUI';

/* Student profile (opened from Batches → Students → View details). UI only, local mock data. */

const TABS = ['Overview', 'Assignments', 'Tests'];

const SUBJECT_STYLE = [
  { icon: Cross, tile: 'bg-[#e8f1fd] text-[#0a66d8]', bar: 'bg-[#0a66d8]', text: 'text-[#0a66d8]' },
  { icon: Pill, tile: 'bg-[#f1ecfd] text-[#7c3aed]', bar: 'bg-[#7c3aed]', text: 'text-[#7c3aed]' },
  { icon: BookOpen, tile: 'bg-[#e3f6ec] text-[#15803d]', bar: 'bg-[#15803d]', text: 'text-[#15803d]' },
];

const STATE_STYLE = {
  'Awaiting review': 'bg-[#fff3e0] text-[#c2700c]',
  Graded: 'bg-[#e3f6ec] text-[#15803d]',
  Late: 'bg-[#fdecec] text-[#dc2626]',
  Missing: 'bg-[#fdecec] text-[#dc2626]',
  'Not submitted': 'bg-[#f1f5f9] text-[#475569]',
  Reviewed: 'bg-[#e3f6ec] text-[#15803d]',
  'Changes requested': 'bg-[#fdf1e2] text-[#8a4b0f]',
};

/* ---------- header (desktop app header + mobile card) ---------- */

function Identity({ student, profile, onBack }) {
  return (
    <div className="flex items-center gap-3 min-w-0">
      <button
        type="button"
        onClick={onBack}
        className="w-8 h-8 -ml-1 rounded-lg inline-flex items-center justify-center text-[#0f172a] hover:bg-[#eef4fb] cursor-pointer shrink-0"
        aria-label="Back to students"
      >
        <ChevronLeft className="w-5 h-5" strokeWidth={1.8} />
      </button>
      <InitialsAvatar name={student.name} size="w-11 h-11" text="text-[14px]" />
      <div className="min-w-0">
        <p className="text-[17px] font-medium text-[#0f172a] leading-tight truncate">{student.name}</p>
        <p className="mt-0.5 text-[11px] text-[#475569] leading-snug lg:truncate">
          {student.studentId ? `${student.studentId} · ` : ''}
          {student.program} · {student.batch} · Enrolled {profile.enrolled}
        </p>
      </div>
    </div>
  );
}

export function StudentProfileHeader({ student, batch, onBack }) {
  const profile = getStudentProfile(student, batch);
  return <Identity student={student} profile={profile} onBack={onBack} />;
}

/* ---------- small pieces ---------- */

function Tabs({ value, onChange }) {
  return (
    <div className="flex gap-1.5 relative overflow-x-auto [scrollbar-width:none] -mx-1 px-1 py-0.5" role="tablist" aria-label="Student profile sections">
      {TABS.map((t) => (
        <button
          key={t}
          type="button"
          role="tab"
          aria-selected={t === value}
          onClick={() => onChange(t)}
          className={`shrink-0 h-9 sm:h-10 min-w-[96px] sm:min-w-[110px] px-5 rounded-full text-[12.5px] sm:text-[13px] font-medium transition cursor-pointer ${
            t === value ? 'bg-[#0a66d8] text-white shadow-[0_4px_10px_-6px_rgba(10,102,216,0.7)]' : 'bg-white text-[#475569] hover:text-[#0a66d8] hover:bg-[#f2f7fe]'
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

function Stat({ value, label, icon: Icon, bg, iconClass }) {
  return (
    <div className={`rounded-2xl px-4 py-4 sm:py-[18px] flex items-start justify-between gap-2 ${bg}`}>
      <div className="min-w-0 pt-1">
        <p className="text-[22px] sm:text-[26px] font-semibold text-[#0f172a] leading-none tracking-[-0.01em]">{value}</p>
        <p className="mt-2.5 text-[11px] text-[#475569]">{label}</p>
      </div>
      <span className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shrink-0 shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
        <Icon className={`w-4 h-4 ${iconClass}`} />
      </span>
    </div>
  );
}

function SectionTitle({ children, action }) {
  return (
    <div className="flex items-center justify-between gap-2 mb-2.5 px-0.5">
      <h3 className="text-[16px] sm:text-[18px] font-medium text-[#0f172a] tracking-[-0.01em]">{children}</h3>
      {action}
    </div>
  );
}

function StatePill({ state, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1 h-6 px-2.5 rounded-full text-[10.5px] font-medium whitespace-nowrap ${STATE_STYLE[state] || STATE_STYLE.Graded} ${className}`}>
      {state === 'Awaiting review' && <Clock3 className="w-3 h-3" />}
      {(state === 'Graded' || state === 'Reviewed') && <CircleCheck className="w-3 h-3" />}
      {(state === 'Late' || state === 'Missing') && <TriangleAlert className="w-3 h-3" />}
      {state}
    </span>
  );
}

function TestRow({ t }) {
  const quiz = t.kind === 'quiz';
  const Icon = quiz ? CircleHelp : t.kind === 'pharmacology' ? Pill : ClipboardList;
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${quiz ? 'bg-[#f1ecfd] text-[#7c3aed]' : 'bg-[#e8f1fd] text-[#0a66d8]'}`}>
          <Icon className="w-4 h-4" />
        </span>
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-[#0f172a] leading-tight">{t.title}</p>
          <p className="mt-0.5 text-[10.5px] text-[#64748b]">{t.date} · {t.minutes} minutes</p>
        </div>
      </div>
      <div className={`mt-2.5 mr-3 rounded-xl px-3 h-10 flex items-center justify-between ${quiz ? 'bg-[#f1ecfd]' : 'bg-[#eaf6fe]'}`}>
        <span className="text-[10.5px] text-[#475569]">Score</span>
        <span className={`text-[18px] font-medium ${quiz ? 'text-[#7c3aed]' : 'text-[#0a66d8]'}`}>{t.score} / {t.max}</span>
      </div>
    </div>
  );
}

const outlineBtn =
  'inline-flex items-center justify-center h-8 px-3 rounded-lg border border-[#cfe0f6] bg-white text-[12px] font-medium text-[#0a66d8] hover:bg-[#f2f7fe] transition cursor-pointer whitespace-nowrap';

/* ---------- modals ---------- */

const FEEDBACK_CHIPS = ['Great participation', 'Keep up the consistency', 'Review the missed session recording', 'Practise dosage calculations'];

function FeedbackModal({ open, student, onClose, onSave }) {
  const [text, setText] = useState('');
  return (
    <Modal
      open={open}
      title={`Add feedback · ${student.name}`}
      onClose={onClose}
      footer={
        <>
          <SecondaryButton onClick={onClose}>Cancel</SecondaryButton>
          <PrimaryButton onClick={() => text.trim() && onSave(text.trim())}>Send feedback</PrimaryButton>
        </>
      }
    >
      <div className="flex flex-wrap gap-1.5 mb-2.5">
        {FEEDBACK_CHIPS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setText((t) => (t ? `${t} ${c}.` : `${c}.`))}
            className="h-6.5 px-2.5 rounded-full bg-[#f4f7fb] border border-[#e3eaf3] text-[11px] text-[#334155] hover:border-[#bcd5f3] hover:text-[#0a66d8] cursor-pointer"
          >
            + {c}
          </button>
        ))}
      </div>
      <textarea
        className={`${inputClass} h-auto py-2 resize-none`}
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={`Write feedback for ${student.name.split(' ')[0]}…`}
        aria-label="Feedback"
        autoFocus
      />
      <p className="mt-1.5 text-[11px] text-[#64748b]">Shared with the student on their dashboard (demo only).</p>
    </Modal>
  );
}

const RATINGS = [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5];

function ReviewModal({ item, student, onClose, onSave }) {
  const [rating, setRating] = useState(null);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const approve = () => (rating == null ? setError('Choose a rating out of 5.') : onSave(item, { review: 'Reviewed', rating, feedback: comment.trim() || 'Good work.' }));
  const requestChanges = () =>
    comment.trim() ? onSave(item, { review: 'Changes requested', rating: null, feedback: comment.trim() }) : setError('Describe the changes you want the student to make.');
  return (
    <Modal
      open={!!item}
      title="Review submission"
      onClose={onClose}
      footer={
        <>
          <SecondaryButton onClick={onClose}>Cancel</SecondaryButton>
          <SecondaryButton onClick={requestChanges}>Request changes</SecondaryButton>
          <PrimaryButton onClick={approve}>Save review</PrimaryButton>
        </>
      }
    >
      {item && (
        <div>
          <p className="text-[13.5px] font-semibold text-[#0f172a]">{item.title}</p>
          <p className="text-[11px] text-[#64748b]">
            {student.name} · Submitted {item.dateLabel} · {item.time} · {item.timing}
          </p>
          <div className="mt-2.5 flex items-center gap-2.5 rounded-lg border border-[#e8eef6] px-3 py-2">
            <FileText className="w-4 h-4 text-[#0a66d8] shrink-0" />
            <span className="flex-1 min-w-0 truncate text-[12px] text-[#0f172a]">{item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.pdf</span>
            <span className="text-[10.5px] text-[#64748b]">1.2 MB</span>
          </div>
          <p className="mt-3 mb-1 text-[12px] font-medium text-[#334155]">Rating (out of 5)</p>
          <div className="flex flex-wrap gap-1.5">
            {RATINGS.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => {
                  setRating(v);
                  setError('');
                }}
                className={`h-7 min-w-9 px-2 rounded-full border text-[11.5px] cursor-pointer transition ${
                  rating === v ? 'bg-[#0a66d8] border-[#0a66d8] text-white' : 'bg-white border-[#dbe5f1] text-[#334155] hover:border-[#0a66d8]'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <label className="block mt-3">
            <span className="block text-[12px] font-medium text-[#334155] mb-1">Tutor feedback</span>
            <textarea
              className={`${inputClass} h-auto py-2 resize-none`}
              rows={3}
              value={comment}
              onChange={(e) => {
                setComment(e.target.value);
                setError('');
              }}
              placeholder="Strengths, and anything to improve or change"
            />
          </label>
          {error && <p className="mt-1.5 text-[11.5px] text-[#dc2626]">{error}</p>}
        </div>
      )}
    </Modal>
  );
}

function AssignmentInfoModal({ item, student, onClose, notify }) {
  if (!item) return null;
  const pending = item.review === 'Not submitted';
  const title = { Reviewed: 'Tutor feedback', 'Changes requested': 'Requested changes', 'Not submitted': 'Assignment details' }[item.review];
  return (
    <Modal
      open
      title={title}
      onClose={onClose}
      footer={
        pending ? (
          <>
            <SecondaryButton onClick={onClose}>Close</SecondaryButton>
            <PrimaryButton
              onClick={() => {
                notify(`Reminder sent to ${student.name} (demo)`);
                onClose();
              }}
            >
              Send reminder
            </PrimaryButton>
          </>
        ) : (
          <PrimaryButton onClick={onClose}>Done</PrimaryButton>
        )
      }
    >
      <p className="text-[13.5px] font-semibold text-[#0f172a]">{item.title}</p>
      <p className="text-[11px] text-[#64748b]">
        {item.subject} · {pending ? `${item.dateLabel} · ${item.time}` : `Submitted ${item.dateLabel} · ${item.time} · ${item.timing}`}
      </p>
      <div className="mt-3 flex items-center gap-2">
        <ReviewPill status={item.review} />
        {item.rating != null && <span className="text-[12px] font-semibold text-[#0f172a]">{item.rating} / 5</span>}
      </div>
      {pending ? (
        <p className="mt-3 text-[12px] text-[#334155] leading-relaxed">
          {student.name.split(' ')[0]} hasn’t submitted this yet{item.timing === 'Missed' ? ' and the deadline has passed' : ''}. You can send a reminder from here.
        </p>
      ) : (
        <div className="mt-3 rounded-xl bg-[#f6f9fc] border border-[#eef2f6] px-3 py-2.5 text-[12px] text-[#334155] leading-relaxed">{item.feedback}</div>
      )}
    </Modal>
  );
}

/* ---------- tabs ---------- */

function OverviewTab({ profile, latestRow, onFeedback, onReview, notify }) {
  const { subjects, sessions, tests, topics, latest } = profile;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-5 items-start">
      <section>
        <SectionTitle>Subject-wise report</SectionTitle>
        <Card className="rounded-2xl! p-4 space-y-4">
          {subjects.map((s, i) => {
            const st = SUBJECT_STYLE[i % SUBJECT_STYLE.length];
            return (
              <div key={s.name} className="flex items-center gap-3">
                <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${st.tile}`}>
                  <st.icon className="w-4 h-4" />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between text-[12px] mb-1.5">
                    <span className="text-[#0f172a] truncate">{s.name}</span>
                    <span className={`font-medium ${st.text}`}>{s.value}%</span>
                  </div>
                  <ProgressBar value={s.value} tone={st.bar} />
                </div>
              </div>
            );
          })}
        </Card>
      </section>

      <section>
        <SectionTitle>Live sessions &amp; attendance</SectionTitle>
        <Card className="rounded-2xl! p-4">
          <p className="text-[16px] sm:text-[17px] font-medium text-[#0f172a]">
            {sessions.attended} of {sessions.total} live sessions attended
          </p>
          <p className="mt-2 text-[10.5px] text-[#64748b]">Last attended · {sessions.last}</p>
          {sessions.missed > 0 ? (
            <p className="mt-2 text-[10.5px] text-[#dc2626]">
              {sessions.missed} missed session{sessions.missed > 1 ? 's' : ''} ·{' '}
              <button type="button" onClick={() => notify('Opening session recording (demo)')} className="relative after:absolute after:-inset-x-1 after:-inset-y-2 hover:underline underline-offset-2 cursor-pointer">
                Recording available
              </button>
            </p>
          ) : (
            <p className="mt-2 text-[10.5px] text-[#15803d]">No missed sessions</p>
          )}
          <button type="button" onClick={onFeedback} className={`${outlineBtn} w-full h-11! mt-3.5 rounded-xl! text-[13px]!`}>
            Add feedback
          </button>
        </Card>
      </section>

      <section className="md:col-span-2 lg:col-span-1">
        <SectionTitle>Latest assignment</SectionTitle>
        <Card className="rounded-2xl! p-4">
          {latest ? (
            <>
              <p className="text-[15px] font-medium text-[#0f172a]">{latest.title}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <StatePill state={latestRow?.review || latest.state} />
                {latest.onTime && (
                  <span className="inline-flex items-center gap-1 h-6 px-2.5 rounded-full bg-[#e3f6ec] text-[#15803d] text-[10.5px] font-medium">
                    <CircleCheck className="w-3 h-3" /> On time
                  </span>
                )}
              </div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <p className="text-[10.5px] text-[#64748b]">Submitted {latest.submitted}</p>
                {latestRow?.review === 'Awaiting review' ? (
                  <button type="button" onClick={() => onReview(latestRow)} className="relative after:absolute after:-inset-x-1 after:-inset-y-2 text-[13px] font-medium text-[#0a66d8] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap">
                    Review submission
                  </button>
                ) : (
                  latestRow?.rating != null && <span className="text-[12px] font-semibold text-[#15803d]">{latestRow.rating} / 5</span>
                )}
              </div>
            </>
          ) : (
            <EmptyState title="No assignments yet" body="Assignments appear here once published." />
          )}
        </Card>
      </section>

      <section>
        <SectionTitle>Tests &amp; assessments</SectionTitle>
        <Card className="rounded-2xl! p-4 space-y-4">
          {tests.slice(0, 2).map((t) => <TestRow key={t.id} t={t} />)}
        </Card>
      </section>

      <section>
        <SectionTitle>Topic-wise report</SectionTitle>
        <Card className="rounded-2xl! p-4 space-y-3">
          <p className="text-[12px] text-[#15803d]">Strong · {topics.strong.name} {topics.strong.value}%</p>
          <p className="text-[12px] text-[#dc2626]">Practice next · {topics.practice.name} {topics.practice.value}%</p>
        </Card>
      </section>
    </div>
  );
}

const REVIEW_PILL = {
  'Awaiting review': 'bg-[#eaf3fe] text-[#1e3a5f]',
  Reviewed: 'bg-[#dcf5e8] text-[#14532d]',
  'Changes requested': 'bg-[#fdf1e2] text-[#8a4b0f]',
  'Not submitted': 'bg-[#eef3f9] text-[#1e293b]',
};
const ASSIGNMENT_FILTERS = ['All', 'Awaiting review', 'Reviewed'];
const INITIAL_ROWS = 4;

function ReviewPill({ status }) {
  return (
    <span className={`inline-flex items-center h-6 px-2.5 rounded-full text-[10.5px] font-medium whitespace-nowrap ${REVIEW_PILL[status]}`}>{status}</span>
  );
}

const ACTION_LABEL = {
  'Awaiting review': 'Review submission',
  Reviewed: 'View feedback',
  'Changes requested': 'View requested changes',
  'Not submitted': 'View assignment',
};

function AssignmentsTab({ rows, onReview, onView }) {
  const [filter, setFilter] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const submitted = rows.filter((r) => r.review !== 'Not submitted').length;
  const awaiting = rows.filter((r) => r.review === 'Awaiting review').length;
  const list = rows.filter(
    (r) => filter === 'All' || (filter === 'Awaiting review' ? r.review === 'Awaiting review' : r.review === 'Reviewed' || r.review === 'Changes requested')
  );
  const visible = showAll ? list : list.slice(0, INITIAL_ROWS);
  const act = (r) => (r.review === 'Awaiting review' ? onReview(r) : onView(r));
  const feedbackText = (r) =>
    r.review === 'Reviewed' ? `${r.rating} / 5 · ${r.feedback}` : r.review === 'Changes requested' ? r.feedback : '—';

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-1 mb-3 px-0.5">
        <h3 className="text-[16px] sm:text-[18px] font-medium text-[#0f172a] tracking-[-0.01em]">Assignments</h3>
        <p className="text-[11px] text-[#475569]">
          {submitted} of {rows.length} submitted · {rows.length - submitted} pending · {awaiting} awaiting review
        </p>
      </div>

      <Card className="rounded-2xl! overflow-hidden">
        <div className="flex gap-1 px-4 sm:px-5 pt-2 border-b border-[#eef2f6] relative overflow-x-auto [scrollbar-width:none]" role="tablist" aria-label="Filter assignments">
          {ASSIGNMENT_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={f === filter}
              onClick={() => {
                setFilter(f);
                setShowAll(false);
              }}
              className={`shrink-0 h-9 px-4 sm:px-5 -mb-px border-b-2 text-[12px] transition cursor-pointer ${
                f === filter ? 'border-[#0a66d8] text-[#0a66d8] font-medium' : 'border-transparent text-[#334155] hover:text-[#0a66d8]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {list.length === 0 ? (
          <EmptyState title="Nothing here yet" body={filter === 'Awaiting review' ? 'No submissions are waiting for review.' : 'No reviewed assignments yet.'} />
        ) : (
          <>
            {/* Table (md+) */}
            <table className="hidden md:table w-full text-left table-fixed">
              <thead className="bg-[#f6f9fc] border-b border-[#eef2f6] text-[11px] text-[#334155]">
                <tr>
                  <th className="px-4 lg:px-5 py-2.5 font-normal w-[27%]">Assignment</th>
                  <th className="px-3 py-2.5 font-normal w-[14%]">Submitted / Due</th>
                  <th className="px-3 py-2.5 font-normal w-[15%]">Review status</th>
                  <th className="px-3 py-2.5 font-normal">Rating &amp; tutor feedback</th>
                  <th className="px-4 lg:px-5 py-2.5 font-normal w-[19%]">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef2f6]">
                {visible.map((r) => (
                  <tr key={r.id} className="hover:bg-[#f9fbfe] align-middle">
                    <td className="px-4 lg:px-5 py-4">
                      <p className="text-[13px] text-[#0f172a] leading-tight">{r.title}</p>
                      <p className={`mt-1 text-[10.5px] ${r.timing === 'Late' || r.timing === 'Missed' ? 'text-[#dc2626]' : 'text-[#475569]'}`}>{r.timing}</p>
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap">
                      <p className="text-[12px] font-medium text-[#0f172a] leading-tight">{r.dateLabel}</p>
                      <p className="mt-1 text-[10.5px] text-[#475569]">{r.time}</p>
                    </td>
                    <td className="px-3 py-4"><ReviewPill status={r.review} /></td>
                    <td className="px-3 py-4 text-[11px] text-[#334155] leading-snug">{feedbackText(r)}</td>
                    <td className="px-4 lg:px-5 py-4">
                      <button type="button" onClick={() => act(r)} className="relative after:absolute after:-inset-x-1 after:-inset-y-2 text-[12px] text-[#0a66d8] hover:underline underline-offset-4 cursor-pointer text-left">
                        {ACTION_LABEL[r.review]}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Cards (mobile) */}
            <ul className="md:hidden divide-y divide-[#eef2f6]">
              {visible.map((r) => (
                <li key={r.id} className="px-4 py-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[13px] text-[#0f172a] leading-tight">{r.title}</p>
                      <p className="mt-1 text-[10.5px] text-[#475569]">
                        <span className={r.timing === 'Late' || r.timing === 'Missed' ? 'text-[#dc2626]' : ''}>{r.timing}</span> · {r.dateLabel} · {r.time}
                      </p>
                    </div>
                    <ReviewPill status={r.review} />
                  </div>
                  {r.review !== 'Not submitted' && r.review !== 'Awaiting review' && (
                    <p className="mt-1.5 text-[11px] text-[#334155] leading-snug">{feedbackText(r)}</p>
                  )}
                  <button type="button" onClick={() => act(r)} className="mt-1.5 text-[12px] text-[#0a66d8] cursor-pointer">
                    {ACTION_LABEL[r.review]}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="flex items-center justify-between gap-2 px-4 lg:px-5 py-3.5 border-t border-[#eef2f6]">
          <p className="text-[11px] text-[#475569]">
            Showing {visible.length} of {list.length} assignments
          </p>
          {list.length > INITIAL_ROWS && (
            <button type="button" onClick={() => setShowAll((v) => !v)} className="relative after:absolute after:-inset-x-1 after:-inset-y-2 text-[11.5px] font-medium text-[#0a66d8] hover:underline underline-offset-4 cursor-pointer">
              {showAll ? 'Show less' : 'Show all'}
            </button>
          )}
        </div>
      </Card>
    </div>
  );
}

const TEST_ICON = {
  practice: { icon: ClipboardList, className: 'text-[#d97706]' },
  quiz: { icon: CircleHelp, className: 'text-[#7c3aed]' },
  pharmacology: { icon: Pill, className: 'text-[#7c3aed]' },
};
const TEST_FILTERS = ['Completed', 'Upcoming'];
const INITIAL_TESTS = 3;
const accuracyOf = (t) => Math.round((t.score / t.max) * 100);
const accuracyPill = (a) => (a >= 80 ? 'bg-[#d9f5e6] text-[#14532d]' : a >= 65 ? 'bg-[#fdf1e2] text-[#8a4b0f]' : 'bg-[#fdecec] text-[#b91c1c]');
const reportBtn =
  'inline-flex items-center justify-center h-8 px-3.5 rounded-lg border border-[#cfe0f6] bg-white text-[11.5px] text-[#0a66d8] hover:bg-[#f2f7fe] transition cursor-pointer whitespace-nowrap';

function TestName({ t }) {
  const { icon: Icon, className } = TEST_ICON[t.kind] || TEST_ICON.practice;
  return (
    <div className="flex items-center gap-3 min-w-0">
      <Icon className={`w-4 h-4 shrink-0 ${className}`} />
      <span className="text-[12.5px] text-[#0f172a] truncate">{t.title}</span>
    </div>
  );
}

function UpcomingTable({ items, onDetails }) {
  return (
    <>
      <table className="hidden md:table w-full text-left table-fixed">
        <thead className="bg-[#f6f9fc] border-b border-[#eef2f6] text-[11px] text-[#334155]">
          <tr>
            <th className="px-4 lg:px-5 py-2.5 font-normal w-[30%]">Assessment</th>
            <th className="px-3 py-2.5 font-normal w-[14%]">Scheduled</th>
            <th className="px-3 py-2.5 font-normal w-[14%]">Questions</th>
            <th className="px-3 py-2.5 font-normal w-[13%]">Duration</th>
            <th className="px-3 py-2.5 font-normal w-[13%]">Status</th>
            <th className="px-4 lg:px-5 py-2.5 font-normal">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#eef2f6]">
          {items.map((u) => (
            <tr key={u.id} className="hover:bg-[#f9fbfe]">
              <td className="px-4 lg:px-5 py-3.5 text-[12.5px] text-[#0f172a]">{u.title}</td>
              <td className="px-3 py-3.5 whitespace-nowrap">
                <p className="text-[12px] text-[#0f172a] leading-tight">{u.date}</p>
                <p className="mt-0.5 text-[10px] text-[#64748b]">{u.time}</p>
              </td>
              <td className="px-3 py-3.5 text-[12px] text-[#0f172a]">{u.questions} questions</td>
              <td className="px-3 py-3.5 text-[12px] text-[#0f172a]">{u.minutes} minutes</td>
              <td className="px-3 py-3.5">
                <span className="inline-flex items-center h-6 px-2.5 rounded-full bg-[#eaf3fe] text-[#1e3a5f] text-[10.5px] font-medium">Upcoming</span>
              </td>
              <td className="px-4 lg:px-5 py-3.5">
                <button type="button" onClick={() => onDetails(u)} className="relative after:absolute after:-inset-x-1 after:-inset-y-2 text-[12px] text-[#0a66d8] hover:underline underline-offset-4 cursor-pointer">
                  View test details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="md:hidden divide-y divide-[#eef2f6]">
        {items.map((u) => (
          <li key={u.id} className="px-4 py-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[13px] text-[#0f172a] leading-tight">{u.title}</p>
                <p className="mt-1 text-[10.5px] text-[#475569]">
                  {u.date} · {u.time} · {u.questions} questions · {u.minutes} min
                </p>
              </div>
              <span className="inline-flex items-center h-6 px-2.5 rounded-full bg-[#eaf3fe] text-[#1e3a5f] text-[10.5px] font-medium shrink-0">Upcoming</span>
            </div>
            <button type="button" onClick={() => onDetails(u)} className="mt-1.5 text-[12px] text-[#0a66d8] cursor-pointer">
              View test details
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

function TestsTab({ tests, upcoming, onReport, onDetails }) {
  const [filter, setFilter] = useState('Completed');
  const [showAll, setShowAll] = useState(false);
  const avg = tests.length ? Math.round(tests.reduce((n, t) => n + accuracyOf(t), 0) / tests.length) : 0;
  const visible = showAll ? tests : tests.slice(0, INITIAL_TESTS);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-1 mb-3 px-0.5">
        <h3 className="text-[16px] sm:text-[18px] font-medium text-[#0f172a] tracking-[-0.01em]">Tests &amp; assessments</h3>
        <p className="text-[11px] text-[#475569]">
          {avg}% average score · {tests.length} completed tests · {upcoming.length} upcoming
        </p>
      </div>

      <Card className="rounded-2xl! overflow-hidden">
        <div className="flex gap-1 px-4 sm:px-5 pt-2 border-b border-[#eef2f6]" role="tablist" aria-label="Filter tests">
          {TEST_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={f === filter}
              onClick={() => setFilter(f)}
              className={`shrink-0 h-9 min-w-[90px] sm:min-w-[110px] px-4 -mb-px border-b-2 text-[12px] transition cursor-pointer ${
                f === filter ? 'border-[#0a66d8] text-[#0a66d8] font-medium' : 'border-transparent text-[#334155] hover:text-[#0a66d8]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {filter === 'Upcoming' ? (
          upcoming.length ? <UpcomingTable items={upcoming} onDetails={onDetails} /> : <EmptyState title="No upcoming tests" body="Scheduled assessments will appear here." />
        ) : tests.length === 0 ? (
          <EmptyState title="No completed tests" body="Results appear here once the student takes a test." />
        ) : (
          <>
            <table className="hidden md:table w-full text-left table-fixed">
              <thead className="bg-[#f6f9fc] border-b border-[#eef2f6] text-[11px] text-[#334155]">
                <tr>
                  <th className="px-4 lg:px-5 py-2.5 font-normal w-[30%]">Test / Assessment</th>
                  <th className="px-3 py-2.5 font-normal w-[14%]">Date</th>
                  <th className="px-3 py-2.5 font-normal w-[14%]">Duration</th>
                  <th className="px-3 py-2.5 font-normal w-[13%]">Score</th>
                  <th className="px-3 py-2.5 font-normal w-[13%]">Accuracy</th>
                  <th className="px-4 lg:px-5 py-2.5 font-normal">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef2f6]">
                {visible.map((t) => {
                  const a = accuracyOf(t);
                  return (
                    <tr key={t.id} className="hover:bg-[#f9fbfe]">
                      <td className="px-4 lg:px-5 py-3.5"><TestName t={t} /></td>
                      <td className="px-3 py-3.5 text-[12px] text-[#0f172a] whitespace-nowrap">{t.date} 2026</td>
                      <td className="px-3 py-3.5 text-[12px] text-[#0f172a]">{t.minutes} minutes</td>
                      <td className="px-3 py-3.5 text-[12px] text-[#0f172a]">{t.score} / {t.max}</td>
                      <td className="px-3 py-3.5">
                        <span className={`inline-flex items-center justify-center h-6 min-w-12 px-2.5 rounded-full text-[10.5px] font-medium ${accuracyPill(a)}`}>{a}%</span>
                      </td>
                      <td className="px-4 lg:px-5 py-3.5">
                        <button type="button" onClick={() => onReport(t)} className={reportBtn}>View test report</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <ul className="md:hidden divide-y divide-[#eef2f6]">
              {visible.map((t) => {
                const a = accuracyOf(t);
                return (
                  <li key={t.id} className="px-4 py-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <TestName t={t} />
                        <p className="mt-1 pl-7 text-[10.5px] text-[#475569]">
                          {t.date} 2026 · {t.minutes} minutes · {t.score} / {t.max}
                        </p>
                      </div>
                      <span className={`inline-flex items-center h-6 px-2.5 rounded-full text-[10.5px] font-medium shrink-0 ${accuracyPill(a)}`}>{a}%</span>
                    </div>
                    <div className="mt-2 pl-7">
                      <button type="button" onClick={() => onReport(t)} className={reportBtn}>View test report</button>
                    </div>
                  </li>
                );
              })}
            </ul>
            {tests.length > INITIAL_TESTS && (
              <div className="flex items-center justify-between gap-2 px-4 lg:px-5 py-3 border-t border-[#eef2f6]">
                <p className="text-[11px] text-[#475569]">Showing {visible.length} of {tests.length} tests</p>
                <button type="button" onClick={() => setShowAll((v) => !v)} className="relative after:absolute after:-inset-x-1 after:-inset-y-2 text-[11.5px] font-medium text-[#0a66d8] hover:underline underline-offset-4 cursor-pointer">
                  {showAll ? 'Show less' : 'Show all'}
                </button>
              </div>
            )}
          </>
        )}
      </Card>

      {upcoming.length > 0 && (
        <section className="mt-8">
          <h3 className="mb-2.5 px-0.5 text-[16px] sm:text-[17px] font-medium text-[#0f172a] tracking-[-0.01em]">Upcoming assessment</h3>
          <Card className="rounded-2xl! overflow-hidden">
            <UpcomingTable items={upcoming.slice(0, 1)} onDetails={onDetails} />
          </Card>
        </section>
      )}
    </div>
  );
}

/* Section split for the report: three areas whose weighted average equals the overall accuracy. */
const REPORT_SECTIONS = [
  { name: 'Clinical judgment', offset: 3 },
  { name: 'Pharmacology', offset: -5 },
  { name: 'Management of care', offset: 2 },
];

function TestReportModal({ test, student, onClose }) {
  if (!test) return null;
  const a = accuracyOf(test);
  const correct = Math.round((a / 100) * test.questions);
  const tiles = [
    ['Score', `${test.score} / ${test.max}`],
    ['Accuracy', `${a}%`],
    ['Duration', `${test.minutes} min`],
  ];
  return (
    <Modal open title="Test report" onClose={onClose} footer={<PrimaryButton onClick={onClose}>Done</PrimaryButton>}>
      <TestName t={test} />
      <p className="mt-0.5 pl-7 text-[11px] text-[#64748b]">
        {student.name} · {test.date} 2026 · {test.questions} questions
      </p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {tiles.map(([label, value]) => (
          <div key={label} className="rounded-xl bg-[#f6f9fc] border border-[#eef2f6] px-3 py-2">
            <p className="text-[10.5px] text-[#64748b]">{label}</p>
            <p className="text-[15px] font-semibold text-[#0f172a]">{value}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[11.5px] text-[#334155]">
        <b className="text-[#15803d]">{correct} correct</b> · <b className="text-[#dc2626]">{test.questions - correct} incorrect</b>
      </p>
      <p className="mt-3 mb-1.5 text-[12px] font-medium text-[#334155]">By section</p>
      <div className="space-y-2.5">
        {REPORT_SECTIONS.map((s) => {
          const v = Math.max(0, Math.min(100, a + s.offset));
          return (
            <div key={s.name}>
              <div className="flex items-center justify-between text-[11.5px] mb-1">
                <span className="text-[#0f172a]">{s.name}</span>
                <span className="font-medium text-[#0f172a]">{v}%</span>
              </div>
              <ProgressBar value={v} tone={v < 65 ? 'bg-[#ef4444]' : 'bg-[#0a66d8]'} />
            </div>
          );
        })}
      </div>
    </Modal>
  );
}

function TestDetailsModal({ test, student, onClose, notify }) {
  if (!test) return null;
  return (
    <Modal
      open
      title="Test details"
      onClose={onClose}
      footer={
        <>
          <SecondaryButton onClick={onClose}>Close</SecondaryButton>
          <PrimaryButton
            onClick={() => {
              notify(`Reminder for “${test.title}” sent to ${student.name} (demo)`);
              onClose();
            }}
          >
            Send reminder
          </PrimaryButton>
        </>
      }
    >
      <p className="text-[13.5px] font-semibold text-[#0f172a]">{test.title}</p>
      <p className="text-[11px] text-[#64748b]">
        {test.date} 2026 · {test.time}
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {[
          ['Questions', `${test.questions}`],
          ['Duration', `${test.minutes} minutes`],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl bg-[#f6f9fc] border border-[#eef2f6] px-3 py-2">
            <p className="text-[10.5px] text-[#64748b]">{label}</p>
            <p className="text-[14px] font-semibold text-[#0f172a]">{value}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 mb-1.5 text-[12px] font-medium text-[#334155]">Topics covered</p>
      <div className="flex flex-wrap gap-1.5">
        {test.topics.map((t) => (
          <span key={t} className="h-6 px-2.5 inline-flex items-center rounded-full bg-[#eaf3fe] text-[#0a66d8] text-[11px]">{t}</span>
        ))}
      </div>
    </Modal>
  );
}

/* ---------- page ---------- */

export default function TutorStudentProfilePage({ student, batch, onBack, notify }) {
  const base = useMemo(() => getStudentProfile(student, batch), [student, batch]);
  const [tab, setTab] = useState('Overview');
  const [rows, setRows] = useState(base.assignmentRows);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [reviewing, setReviewing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [testReport, setTestReport] = useState(null);
  const [testDetails, setTestDetails] = useState(null);

  const latestRow = rows.find((r) => r.title === base.latest?.title);

  const saveReview = (item, result) => {
    setRows((rs) => rs.map((r) => (r.id === item.id ? { ...r, ...result } : r)));
    setReviewing(null);
    notify(result.review === 'Reviewed' ? `Reviewed “${item.title}” · ${result.rating} / 5 (demo)` : `Changes requested on “${item.title}” (demo)`);
  };

  return (
    <div>
      {/* Tablet / mobile identity (desktop shows it in the app header) */}
      <Card className="lg:hidden p-3 mb-3">
        <Identity student={student} profile={base} onBack={onBack} />
      </Card>

      <div className="mb-4">
        <Tabs value={tab} onChange={setTab} />
      </div>

      {/* Summary stats belong to the Overview tab (the Assignments reference shows none) */}
      <div className={`${tab === 'Overview' ? 'grid' : 'hidden'} grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mb-5`}>
        <Stat value={`${base.progress}%`} label="Learning progress" icon={ChartColumnIncreasing} bg="bg-[#eaf3fe]" iconClass="text-[#2f7de1]" />
        <Stat value={`${base.attendance}%`} label="Attendance" icon={CalendarCheck2} bg="bg-[#e8f5ee]" iconClass="text-[#15803d]" />
        <Stat value={`${base.hours}h`} label="Hours spent" icon={Clock3} bg="bg-[#f1ecfd]" iconClass="text-[#7c3aed]" />
        <Stat value={`${base.assignments.done}/${base.assignments.total}`} label="Assignments" icon={ClipboardList} bg="bg-[#fdf4e3]" iconClass="text-[#d97706]" />
      </div>

      <div role="tabpanel" aria-label={tab}>
        {tab === 'Overview' && (
          <OverviewTab profile={base} latestRow={latestRow} onFeedback={() => setFeedbackOpen(true)} onReview={setReviewing} notify={notify} />
        )}
        {tab === 'Assignments' && <AssignmentsTab rows={rows} onReview={setReviewing} onView={setViewing} />}
        {tab === 'Tests' && <TestsTab tests={base.tests} upcoming={base.upcomingTests || []} onReport={setTestReport} onDetails={setTestDetails} />}
      </div>

      <FeedbackModal
        key={feedbackOpen ? 'open' : 'closed'}
        open={feedbackOpen}
        student={student}
        onClose={() => setFeedbackOpen(false)}
        onSave={() => {
          setFeedbackOpen(false);
          notify(`Feedback sent to ${student.name} (demo)`);
        }}
      />
      <ReviewModal key={reviewing?.id || 'none'} item={reviewing} student={student} onClose={() => setReviewing(null)} onSave={saveReview} />
      <AssignmentInfoModal item={viewing} student={student} onClose={() => setViewing(null)} notify={notify} />
      <TestReportModal test={testReport} student={student} onClose={() => setTestReport(null)} />
      <TestDetailsModal test={testDetails} student={student} onClose={() => setTestDetails(null)} notify={notify} />
    </div>
  );
}
