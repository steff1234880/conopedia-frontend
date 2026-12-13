import React, { useState } from 'react';
import { ArrowLeft, FileText, Star, ChevronDown, CircleCheck, CircleAlert, Clock3 } from 'lucide-react';
import { InitialsAvatar } from './TutorUI';
import { MAX_MARKS, GRADES, RATING_LABELS, gradeFor, getSubmissions, getSubmission, summarize, batchOf, reviewTitle } from './assignmentReview';

/**
 * Workspace → Assignments → Review:
 *   Submissions list → Grade a submission → Feedback sent → Back to submissions
 *   Submissions list → View feedback (already reviewed)
 * State lives in TutorBoard so the app header can show each step's title.
 */

const card = 'bg-white rounded-2xl border border-[#eef2f6] shadow-[0_1px_2px_rgba(15,23,42,0.04)]';

function Pill({ tone, icon: Icon, children }) {
  const tones = {
    awaiting: 'bg-[#fff1dc] text-[#b45309]',
    ontime: 'bg-[#e3f5e9] text-[#15803d]',
    late: 'bg-[#fde3e3] text-[#dc2626]',
    reviewed: 'bg-[#e3f5e9] text-[#15803d]',
  };
  return (
    <span className={`inline-flex items-center gap-1 h-5 px-2 rounded-full text-[10.5px] font-medium whitespace-nowrap ${tones[tone]}`}>
      {Icon && <Icon className="w-3 h-3" />}
      {children}
    </span>
  );
}

/** Desktop header bar for the grading screen. */
export function GradeHeader({ flow, onBack }) {
  const sub = getSubmission(flow.assignment, flow.submissionId);
  if (!sub) return null;
  const batch = batchOf(flow.assignment);
  return (
    <div className="flex items-center gap-2.5 min-w-0 flex-1">
      <button type="button" onClick={onBack} aria-label="Back to submissions" className="w-7 h-7 -ml-1 rounded-full flex items-center justify-center text-[#475569] hover:bg-[#f1f5f9] hover:text-[#0a66d8] cursor-pointer shrink-0">
        <ArrowLeft className="w-4 h-4" />
      </button>
      <InitialsAvatar name={sub.student.name} size="w-9 h-9" text="text-[11px]" />
      <div className="min-w-0">
        <p className="text-[10px] text-[#475569] leading-tight truncate">Assignment · {flow.assignment.title}</p>
        <div className="flex items-center gap-2 min-w-0 flex-wrap">
          <p className="text-[18px] font-semibold text-[#0f172a] leading-tight">{sub.student.name}</p>
          {sub.state === 'reviewed' ? <Pill tone="reviewed" icon={CircleCheck}>Reviewed</Pill> : <Pill tone="awaiting" icon={Clock3}>Awaiting review</Pill>}
          <Pill tone={sub.late ? 'late' : 'ontime'} icon={sub.late ? CircleAlert : CircleCheck}>{sub.late ? 'Late' : 'On time'}</Pill>
          <span className="hidden xl:inline text-[10px] text-[#475569] whitespace-nowrap">
            {batch.program} · {batch.name} · Submitted {sub.dateLabel} · {sub.time}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- 1. Submissions list ---------- */

const TABS = ['All', 'Awaiting', 'Reviewed', 'Late'];
const REVIEW_PILL = { awaiting: 'bg-[#e8f1fd] text-[#0f172a]', reviewed: 'bg-[#e8f1fd] text-[#0f172a]', missing: 'bg-[#f1f5f9] text-[#475569]' };
const REVIEW_LABEL = { awaiting: 'Awaiting review', reviewed: 'Reviewed', missing: 'Not submitted' };

function SummaryStat({ value, label, tone = 'text-[#0f172a]', big }) {
  return (
    <div className="min-w-0">
      <p className={`${big ? 'text-[22px]' : 'text-[17px]'} font-semibold leading-none tabular-nums ${tone}`}>{value}</p>
      <p className="mt-1.5 text-[10px] text-[#475569] truncate">{label}</p>
    </div>
  );
}

function SubmissionsList({ flow, actions, notify }) {
  const { assignment } = flow;
  const batch = batchOf(assignment);
  const list = getSubmissions(assignment);
  const sum = summarize(list);
  const [tab, setTab] = useState(flow.tab || 'All');
  const [missingOnly, setMissingOnly] = useState(false);

  const rows = missingOnly
    ? list.filter((s) => s.state === 'missing')
    : list.filter((s) => s.state !== 'missing').filter((s) => (tab === 'All' ? true : tab === 'Awaiting' ? s.state === 'awaiting' : tab === 'Reviewed' ? s.state === 'reviewed' : s.late));
  const pickTab = (t) => {
    setTab(t);
    setMissingOnly(false);
    actions.setTab(t);
  };

  return (
    <div>
      <h2 className="text-[18px] sm:text-[20px] font-semibold text-[#0f172a] tracking-[-0.01em]">{assignment.title}</h2>
      <p className="mt-0.5 text-[10px] text-[#475569]">
        {batch.program} · {batch.name} · Due {assignment.due.replace(/ \d{4}$/, '')}, 11:59 PM
      </p>

      <div className={`${card} rounded-xl! mt-3 px-4 py-3 grid grid-cols-2 sm:grid-cols-5 gap-x-4 gap-y-3`}>
        <SummaryStat big value={`${sum.submitted} / ${sum.total}`} label="Submitted" tone="text-[#0a66d8]" />
        <SummaryStat value={sum.awaiting} label="Awaiting review" />
        <SummaryStat value={sum.reviewed} label="Reviewed" />
        <SummaryStat value={sum.missing} label="Missing" />
        <SummaryStat value={sum.late} label={sum.late === 1 ? 'Late submission' : 'Late submissions'} tone={sum.late ? 'text-[#dc2626]' : 'text-[#0f172a]'} />
      </div>

      <div className={`${card} rounded-xl! mt-4 overflow-hidden`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3 sm:px-4 pt-2.5">
          <div className="flex gap-1 relative overflow-x-auto [scrollbar-width:none]" role="tablist" aria-label="Filter submissions">
            {TABS.map((t) => {
              const active = !missingOnly && t === tab;
              return (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => pickTab(t)}
                  className={`shrink-0 h-8 px-3.5 text-[11.5px] border-b-2 transition cursor-pointer ${active ? 'border-[#0a66d8] text-[#0a66d8] font-medium' : 'border-transparent text-[#475569] hover:text-[#0a66d8]'}`}
                >
                  {t}
                </button>
              );
            })}
          </div>
          <button type="button" onClick={() => setMissingOnly((m) => !m)} className="relative after:absolute after:-inset-x-1 after:-inset-y-2 self-start sm:self-auto pb-2 sm:pb-0 text-[11px] font-medium text-[#0a66d8] hover:underline underline-offset-4 cursor-pointer">
            {missingOnly ? 'Show submitted work' : 'Show students who haven’t submitted'}
          </button>
        </div>

        {/* Desktop / tablet table */}
        <div className="hidden md:block mt-1.5">
          <div className="grid grid-cols-[1.6fr_1fr_1fr_0.9fr_1fr] gap-3 px-4 h-9 items-center bg-[#f6f8fb] border-y border-[#eef2f6] text-[10px] font-medium text-[#475569]">
            <span>Student</span>
            <span>Submitted</span>
            <span>Review status</span>
            <span>Submission status</span>
            <span>Action</span>
          </div>
          <ul className="divide-y divide-[#eef2f6]">
            {rows.map((s) => (
              <li key={s.id} className="grid grid-cols-[1.6fr_1fr_1fr_0.9fr_1fr] gap-3 px-4 h-[52px] items-center">
                <span className="flex items-center gap-2.5 min-w-0">
                  <InitialsAvatar name={s.student.name} size="w-7 h-7" text="text-[10px]" />
                  <span className="min-w-0">
                    <span className="block text-[11.5px] font-medium text-[#0f172a] truncate">{s.student.name}</span>
                    <span className="block text-[10px] text-[#64748b] truncate">{batch.program} · {batch.name}</span>
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-medium text-[#0f172a]">{s.dateLabel}</span>
                  {s.time && <span className="block text-[10px] text-[#475569]">{s.time}</span>}
                </span>
                <span>
                  <span className={`inline-flex items-center justify-center h-[19px] px-3 min-w-[86px] rounded-full text-[10px] font-medium ${REVIEW_PILL[s.state]}`}>
                    {s.state === 'awaiting' && s.draft ? 'Draft saved' : REVIEW_LABEL[s.state]}
                  </span>
                </span>
                <span>
                  {s.state === 'missing' ? (
                    <span className="inline-flex items-center justify-center h-[19px] px-3 rounded-full text-[10px] font-medium bg-[#f1f5f9] text-[#475569]">Missing</span>
                  ) : (
                    <span className={`inline-flex items-center justify-center h-[19px] px-3 min-w-[46px] rounded-full text-[10px] font-medium ${s.late ? 'bg-[#fde3e3] text-[#dc2626]' : 'bg-[#dcf3e5] text-[#15803d]'}`}>
                      {s.late ? 'Late' : 'On time'}
                    </span>
                  )}
                </span>
                <RowAction s={s} actions={actions} notify={notify} />
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile cards */}
        <ul className="md:hidden mt-2 divide-y divide-[#eef2f6] border-t border-[#eef2f6]">
          {rows.map((s) => (
            <li key={s.id} className="px-3 py-3">
              <div className="flex items-center gap-2.5">
                <InitialsAvatar name={s.student.name} size="w-8 h-8" text="text-[10px]" />
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-medium text-[#0f172a] truncate">{s.student.name}</p>
                  <p className="text-[10.5px] text-[#64748b]">
                    {s.state === 'missing' ? 'Not submitted' : `Submitted ${s.dateLabel} · ${s.time}`}
                  </p>
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  <span className={`inline-flex items-center h-[19px] px-2.5 rounded-full text-[10px] font-medium ${REVIEW_PILL[s.state]}`}>{s.state === 'awaiting' && s.draft ? 'Draft saved' : REVIEW_LABEL[s.state]}</span>
                  {s.state !== 'missing' && (
                    <span className={`inline-flex items-center h-[19px] px-2.5 rounded-full text-[10px] font-medium ${s.late ? 'bg-[#fde3e3] text-[#dc2626]' : 'bg-[#dcf3e5] text-[#15803d]'}`}>
                      {s.late ? 'Late' : 'On time'}
                    </span>
                  )}
                </div>
                <RowAction s={s} actions={actions} notify={notify} />
              </div>
            </li>
          ))}
        </ul>

        {rows.length === 0 && (
          <p className="px-4 py-8 text-center text-[12px] text-[#64748b] border-t border-[#eef2f6]">
            {missingOnly ? 'Everyone has submitted this assignment.' : `No ${tab.toLowerCase()} submissions.`}
          </p>
        )}

        <p className="px-4 py-3 border-t border-[#eef2f6] text-[10.5px] text-[#475569]">
          {missingOnly
            ? `Showing ${rows.length} student${rows.length === 1 ? '' : 's'} who haven’t submitted`
            : `Showing ${rows.length} of ${sum.submitted} submissions`}
        </p>
      </div>
    </div>
  );
}

function RowAction({ s, actions, notify }) {
  const cls = 'relative after:absolute after:-inset-x-1 after:-inset-y-2 text-[11px] font-medium text-[#0a66d8] hover:underline underline-offset-4 cursor-pointer text-left whitespace-nowrap';
  if (s.state === 'awaiting') return <button type="button" onClick={() => actions.grade(s.id)} className={cls}>Review submission</button>;
  if (s.state === 'reviewed') return <button type="button" onClick={() => actions.viewFeedback(s.id)} className={cls}>View feedback</button>;
  return <button type="button" onClick={() => notify(`Reminder sent to ${s.student.name} (demo)`)} className={cls}>Send reminder</button>;
}

/* ---------- 2. Grade a submission ---------- */

function Label({ children, htmlFor }) {
  return <label htmlFor={htmlFor} className="block mb-1 text-[10px] text-[#475569]">{children}</label>;
}

function GradeView({ flow, actions, notify }) {
  const { assignment } = flow;
  const sub = getSubmission(assignment, flow.submissionId);
  const batch = batchOf(assignment);
  const init = sub.draft || {};
  const [rating, setRating] = useState(init.rating || 0);
  const [marks, setMarks] = useState(init.marks ?? '');
  const [gradeOverride, setGradeOverride] = useState(init.gradeOverride || '');
  const [feedback, setFeedback] = useState(init.feedback || '');
  const [errors, setErrors] = useState({});

  const marksNum = Number(marks);
  const marksValid = marks !== '' && Number.isFinite(marksNum) && marksNum >= 0 && marksNum <= MAX_MARKS;
  const percent = marksValid ? Math.round((marksNum / MAX_MARKS) * 100) : null;
  const grade = gradeOverride || (percent !== null ? gradeFor(percent) : '');

  const send = () => {
    const e = {};
    if (!rating) e.rating = 'Choose a rating.';
    if (!marksValid) e.marks = `Enter marks between 0 and ${MAX_MARKS}.`;
    if (!feedback.trim()) e.feedback = 'Write feedback before sending.';
    setErrors(e);
    if (Object.keys(e).length) return;
    actions.send(sub.id, { marks: marksNum, rating, grade, feedback: feedback.trim() });
  };
  const saveDraft = () => {
    actions.saveDraft(sub.id, { rating, marks, gradeOverride, feedback });
    notify(`Review draft saved for ${sub.student.name}`);
  };

  return (
    <div>
      {/* Tablet / mobile header card */}
      <div className={`${card} lg:hidden p-3.5 mb-4`}>
        <GradeHeader flow={flow} onBack={actions.backToList} />
        <p className="xl:hidden mt-1.5 pl-[74px] text-[10px] text-[#475569]">
          {batch.program} · {batch.name} · Submitted {sub.dateLabel} · {sub.time}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] gap-4 items-start">
        <section className={`${card} p-3.5 lg:min-h-[560px]`}>
          <h2 className="text-[14px] font-medium text-[#0f172a]">Submitted work</h2>
          <div className="mt-2.5 rounded-xl bg-[#e6f1fd] px-3 py-2.5 flex items-center gap-2.5">
            <FileText className="w-4 h-4 text-[#0a66d8] shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#0a66d8] truncate">{sub.file}</p>
              <p className="text-[10px] text-[#475569]">{sub.fileMeta}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => notify(`Opening ${sub.file} (demo)`)}
            className="mt-2 w-full h-8 rounded-lg border border-[#cfe0f6] bg-white text-[11.5px] font-medium text-[#0a66d8] hover:bg-[#f2f7fe] cursor-pointer"
          >
            Open attachment
          </button>
          <p className="mt-3 text-[10.5px] text-[#475569]">Student note</p>
          <p className="mt-1 text-[12px] leading-relaxed text-[#0f172a]">{sub.note}</p>
        </section>

        <div className="space-y-4 min-w-0">
          <section>
            <h2 className="mb-2 text-[14px] font-medium text-[#0f172a]">Marks &amp; grade</h2>
            <div className={`${card} p-3.5`}>
              <p className="text-[14px] font-medium text-[#0f172a]">Grade this submission</p>
              <p className="mt-2 text-[10px] font-medium text-[#334155]">Rate the work</p>
              <div className="mt-1.5 flex gap-2" role="radiogroup" aria-label="Rating">
                {[1, 2, 3, 4, 5].map((n) => {
                  const on = n <= rating;
                  return (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={n === rating}
                      aria-label={`${n} star${n > 1 ? 's' : ''}`}
                      onClick={() => {
                        setRating(n);
                        setErrors((x) => ({ ...x, rating: undefined }));
                      }}
                      className={`w-[34px] h-[30px] rounded-md flex items-center justify-center transition cursor-pointer ${on ? 'bg-[#fdf1d3]' : 'bg-[#f1f4f8] hover:bg-[#e9eef5]'}`}
                    >
                      <Star className={`w-4 h-4 ${on ? 'text-[#e0a21b]' : 'text-[#94a3b8]'}`} fill={on ? 'currentColor' : 'none'} />
                    </button>
                  );
                })}
              </div>
              <p className={`mt-1 text-[10px] ${errors.rating ? 'text-[#dc2626]' : 'text-[#475569]'}`}>
                {errors.rating || (rating ? `${rating} of 5 · ${RATING_LABELS[rating]}` : 'Not rated yet')}
              </p>

              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="rv-marks">Marks</Label>
                  <div className="relative">
                    <input
                      id="rv-marks"
                      type="number"
                      inputMode="numeric"
                      min="0"
                      max={MAX_MARKS}
                      value={marks}
                      onChange={(e) => {
                        setMarks(e.target.value);
                        setErrors((x) => ({ ...x, marks: undefined }));
                      }}
                      className={`w-full h-10 pl-3 pr-10 rounded-lg border-2 bg-white text-[14px] text-[#0f172a] focus:outline-none ${errors.marks ? 'border-[#f87171]' : 'border-[#e3eaf3] focus:border-[#0a66d8]'}`}
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-[#475569]">/ {MAX_MARKS}</span>
                  </div>
                  <p className={`mt-1 text-[10px] ${errors.marks ? 'text-[#dc2626]' : 'text-[#475569]'}`}>{errors.marks || `Maximum ${MAX_MARKS} marks`}</p>
                </div>
                <div>
                  <Label htmlFor="rv-grade">Grade</Label>
                  <div className="relative">
                    <select
                      id="rv-grade"
                      value={grade}
                      onChange={(e) => setGradeOverride(e.target.value)}
                      className="w-full h-10 pl-3 pr-8 rounded-lg border border-[#e3eaf3] bg-white text-[14px] font-medium text-[#0f172a] appearance-none cursor-pointer focus:outline-none focus:border-[#0a66d8]"
                    >
                      {!grade && <option value="">—</option>}
                      {GRADES.map((g) => <option key={g} value={g}>{g}</option>)}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#475569]" />
                  </div>
                  <p className="mt-1 text-[10px] text-[#475569]">
                    {gradeOverride ? 'Set manually' : percent !== null ? `${percent}% based on marks` : 'Calculated from marks'}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-2 text-[14px] font-medium text-[#0f172a]">Feedback</h2>
            <div className={`${card} p-3.5`}>
              <Label htmlFor="rv-feedback">Feedback to student</Label>
              <textarea
                id="rv-feedback"
                rows={5}
                value={feedback}
                onChange={(e) => {
                  setFeedback(e.target.value);
                  setErrors((x) => ({ ...x, feedback: undefined }));
                }}
                placeholder="Share what went well and what to improve…"
                className="w-full min-h-[120px] resize-y bg-transparent text-[12.5px] leading-relaxed text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none"
              />
              <p className={`text-[10px] ${errors.feedback ? 'text-[#dc2626]' : 'text-[#475569]'}`}>
                {errors.feedback || `Required before sending · ${feedback.length} characters`}
              </p>
            </div>
          </section>

          <div>
            <p className="text-[10px] text-[#475569]">The student will receive the grade, rating and feedback.</p>
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button type="button" onClick={send} className="h-9 rounded-lg bg-[#0a66d8] text-white text-[12px] font-medium shadow-[0_4px_12px_-6px_rgba(10,102,216,0.6)] hover:bg-[#0858bd] active:scale-[0.98] transition cursor-pointer">
                Send feedback
              </button>
              <button type="button" onClick={saveDraft} className="h-9 rounded-lg bg-white border border-[#cfe0f6] text-[#0a66d8] text-[12px] font-medium hover:bg-[#f2f7fe] active:scale-[0.98] transition cursor-pointer">
                Save review draft
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 3. Feedback sent / view feedback ---------- */

function FeedbackIllustration() {
  return (
    <div className="relative w-[76px] h-[62px]" aria-hidden="true">
      <span className="absolute left-0 top-1 text-[#7cc4f5] text-[11px] leading-none">✦</span>
      <span className="absolute right-1 top-0 w-2 h-2 rotate-45 border-t-2 border-r-2 border-[#9fd3f7]" />
      <span className="absolute left-3 bottom-0 right-3 h-2 rounded-full bg-[#d5eedf]" />
      <span className="absolute left-[10px] top-[6px] w-[44px] h-[40px] rounded-xl bg-[#dcebfb] border border-[#b8d6f6] -rotate-6 flex flex-col justify-center gap-[4px] px-2">
        <span className="h-[3px] rounded bg-[#7fb0ea]" />
        <span className="h-[3px] w-3/4 rounded bg-[#7fb0ea]" />
        <span className="h-[3px] w-1/2 rounded bg-[#7fb0ea]" />
      </span>
      <span className="absolute right-[8px] bottom-[6px] w-[30px] h-[30px] rounded-full bg-[#22c55e] ring-[3px] ring-white flex items-center justify-center shadow-md">
        <CircleCheck className="w-4.5 h-4.5 text-white" />
      </span>
    </div>
  );
}

function FeedbackView({ flow, actions }) {
  const { assignment } = flow;
  const sub = getSubmission(assignment, flow.submissionId);
  const batch = batchOf(assignment);
  const r = sub.review;
  const percent = Math.round((r.marks / MAX_MARKS) * 100);
  return (
    <div className="max-w-[440px] mx-auto pt-2 sm:pt-8 space-y-4">
      <section className={`${card} px-4 sm:px-5 py-4`}>
        <h2 className="text-[15px] font-semibold text-[#0f172a]">{assignment.title}</h2>
        <p className="mt-0.5 text-[10px] text-[#475569]">{sub.student.name} · {batch.name}</p>
        <p className="mt-1.5 text-[10.5px] font-medium text-[#0a66d8]">
          {r.marks} / {MAX_MARKS} marks · {percent}% · Grade {r.grade}
        </p>
        <p className="mt-1 text-[10px] text-[#0f172a]">Rating · {r.rating} / 5</p>
        <p className="mt-2 text-[12px] leading-relaxed text-[#0f172a]">{r.feedback}</p>
        <span className="mt-2.5 inline-flex items-center gap-1 h-5 px-2 rounded-full bg-[#e3f5e9] text-[10.5px] font-medium text-[#15803d]">
          <CircleCheck className="w-3 h-3" /> Reviewed
        </span>
      </section>
      {flow.justSent && (
        <section className="rounded-2xl bg-[#e9f7ef] border border-[#d5efe0] px-4 sm:px-5 py-4">
          <FeedbackIllustration />
          <h3 className="mt-2 text-[18px] font-semibold text-[#15803d]">Feedback sent</h3>
          <p className="mt-1 text-[11px] text-[#334155]">
            {sub.student.name.split(' ')[0]} has been notified. The submission is now marked Reviewed.
          </p>
        </section>
      )}
      <div className="flex justify-center">
        <button type="button" onClick={actions.backToList} className="w-full sm:w-[200px] h-9 rounded-lg bg-[#0a66d8] text-white text-[12px] font-medium shadow-[0_4px_12px_-6px_rgba(10,102,216,0.6)] hover:bg-[#0858bd] active:scale-[0.98] transition cursor-pointer">
          Back to submissions
        </button>
      </div>
    </div>
  );
}

/* ---------- page ---------- */

export default function TutorAssignmentReview({ flow, actions, notify }) {
  const title = reviewTitle(flow);
  return (
    <div>
      {/* Phones: the header has no room for the page title */}
      {title && <p className="sm:hidden mb-3 text-[16px] font-semibold text-[#0f172a]">{title}</p>}
      {flow.view === 'list' && <SubmissionsList flow={flow} actions={actions} notify={notify} />}
      {flow.view === 'grade' && <GradeView key={flow.submissionId} flow={flow} actions={actions} notify={notify} />}
      {flow.view === 'sent' && <FeedbackView flow={flow} actions={actions} />}
    </div>
  );
}
