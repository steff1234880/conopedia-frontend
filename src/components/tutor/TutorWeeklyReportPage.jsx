import React from 'react';
import { ChevronLeft, ChevronRight, Users, LayoutGrid, Video, ClipboardCheck, CircleCheck, CircleX, Clock3, TrendingUp, TrendingDown, RefreshCw, Target, Hourglass } from 'lucide-react';
import { InitialsAvatar } from './TutorUI';
import { addDays } from './attendanceStore';
import { getWeeklyReport } from './weeklyReport';

/* Dashboard → Weekly report. Layout follows the Figma reference; all figures come from mock data. */

const cardClass = 'bg-white rounded-xl border border-[#e8eef6] shadow-[0_1px_2px_rgba(15,23,42,0.04)]';

/* ---------- header (desktop bar + mobile card) ---------- */

function Title({ report, onBack }) {
  return (
    <div className="flex items-center gap-2 min-w-0">
      <button
        type="button"
        onClick={onBack}
        aria-label="Back to dashboard"
        className="w-7 h-7 -ml-1 rounded-full flex items-center justify-center text-[#0f172a] hover:bg-[#f1f5f9] hover:text-[#0a66d8] cursor-pointer shrink-0"
      >
        <ChevronLeft className="w-4.5 h-4.5" />
      </button>
      <div className="min-w-0">
        <p className="text-[16px] sm:text-[17px] font-semibold text-[#0f172a] leading-tight truncate">Your weekly report</p>
        <p className="text-[10px] text-[#475569] truncate">
          All {report.stats.batches} batches · {report.stats.students} students · {report.label}
        </p>
      </div>
    </div>
  );
}

export function WeeklyReportHeader({ week, onBack }) {
  return <Title report={getWeeklyReport(week)} onBack={onBack} />;
}

/* ---------- top row ---------- */

function WeekStepper({ label, onPrev, onNext }) {
  const arrow = 'w-7 h-7 rounded-lg bg-[#e8f1fd] text-[#0a66d8] flex items-center justify-center hover:bg-[#d7e8fc] cursor-pointer shrink-0';
  return (
    <div className={`${cardClass} h-11 px-2 flex items-center justify-between gap-3 w-full sm:w-auto sm:min-w-[284px]`}>
      <button type="button" onClick={onPrev} aria-label="Previous week" className={arrow}>
        <ChevronLeft className="w-4 h-4" />
      </button>
      <span className="text-[15px] sm:text-[16px] font-semibold text-[#0a66d8] whitespace-nowrap tabular-nums" aria-live="polite">
        {label}
      </span>
      <button type="button" onClick={onNext} aria-label="Next week" className={arrow}>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

function StatTile({ value, label, icon: Icon, tone }) {
  return (
    <div className={`rounded-xl border px-3 py-2 min-w-0 ${tone.box}`}>
      <div className="flex items-start justify-between gap-2">
        <span className={`text-[22px] sm:text-[24px] font-semibold leading-none tabular-nums ${tone.text}`}>{value}</span>
        <Icon className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${tone.text}`} />
      </div>
      <p className="mt-1.5 text-[10px] text-[#475569] truncate">{label}</p>
    </div>
  );
}

/* ---------- attendance pulse ---------- */

function PulseRing({ value }) {
  const size = 64;
  const stroke = 5;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#ffffff" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - (value ?? 0) / 100)} />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[17px] font-semibold leading-none">{value === null ? '—' : `${value}%`}</span>
        <span className="mt-0.5 text-[6px] font-semibold tracking-wide uppercase text-white/85">Attendance</span>
      </span>
    </div>
  );
}

function PulseTile({ value, label, icon: Icon }) {
  return (
    <div className="rounded-lg bg-white/14 border border-white/15 px-2.5 py-2 min-w-0">
      <div className="flex items-start justify-between gap-2">
        <span className="text-[20px] font-semibold leading-none tabular-nums">{value}</span>
        <Icon className="w-3.5 h-3.5 text-white/90 shrink-0" />
      </div>
      <p className="mt-1.5 text-[10.5px] text-white/90">{label}</p>
    </div>
  );
}

function AttendancePulse({ report }) {
  const { pulse } = report;
  const seg = (n) => (pulse.marked ? `${(n / pulse.marked) * 100}%` : '0%');
  const up = (pulse.delta ?? 0) >= 0;
  return (
    <section className="rounded-xl bg-gradient-to-r from-[#0b5fd0] to-[#1677e6] text-white px-3.5 sm:px-4 py-3 shadow-[0_12px_30px_-22px_rgba(11,95,208,0.8)]">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[12.5px] font-medium">Attendance pulse</h2>
        {report.isCurrentWeek && <span className="h-[15px] px-1.5 rounded bg-white/15 text-[7.5px] font-semibold tracking-wide uppercase flex items-center">This week</span>}
      </div>
      <div className="mt-2 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-3 md:gap-6 items-center">
        <div className="flex items-center gap-3.5 min-w-0">
          <PulseRing value={pulse.rate} />
          <div className="min-w-0">
            <p className="text-[16px] sm:text-[17px] font-semibold leading-tight">{up ? 'A stronger teaching week' : 'A quieter teaching week'}</p>
            <p className="mt-0.5 text-[10px] text-white/90">Across all {report.stats.batches} batches</p>
            {pulse.delta !== null && (
              <span className="mt-1.5 inline-flex items-center gap-1 h-[17px] px-2 rounded-md bg-white/90 text-[#0a66d8] text-[10px] font-medium">
                {up ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                {up ? '+' : '−'}{Math.abs(pulse.delta)} pts vs last week
              </span>
            )}
          </div>
        </div>
        <div className="min-w-0">
          <div className="grid grid-cols-3 gap-2">
            <PulseTile value={pulse.present} label="Present" icon={CircleCheck} />
            <PulseTile value={pulse.absent} label="Absent" icon={CircleX} />
            <PulseTile value={pulse.excused} label="Excused" icon={Clock3} />
          </div>
          <div className="mt-2 h-1 rounded-full bg-white/20 overflow-hidden flex" aria-hidden="true">
            <span className="h-full bg-[#4ade80]" style={{ width: seg(pulse.present) }} />
            <span className="h-full bg-[#f87171]" style={{ width: seg(pulse.absent) }} />
            <span className="h-full bg-[#c4b5fd]" style={{ width: seg(pulse.excused) }} />
          </div>
          <div className="mt-1 flex justify-between text-[10px] text-white/85">
            <span>{pulse.marked} student attendances</span>
            <span>{report.stats.classesHeld} classes held</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- batches compare + attendance across batches ---------- */

function BatchCompare({ report, onOpenBatch }) {
  return (
    <section className={`${cardClass} p-3.5 sm:p-4 min-w-0`}>
      <h2 className="text-[14px] font-semibold text-[#0f172a]">How your batches compare</h2>
      <p className="mt-0.5 text-[10.5px] text-[#475569]">Attendance, learning progress and pending reviews</p>
      <div className="mt-2.5 relative overflow-x-auto">
        <table className="w-full min-w-[420px] text-left">
          <thead>
            <tr className="text-[10px] text-[#475569]">
              <th className="font-normal py-1.5 pr-2">Batch</th>
              <th className="font-normal py-1.5 pr-2">Students</th>
              <th className="font-normal py-1.5 pr-2">Attendance</th>
              <th className="font-normal py-1.5 pr-2">Progress</th>
              <th className="font-normal py-1.5 text-center">To review</th>
            </tr>
          </thead>
          <tbody>
            {report.rows.map((r) => (
              <tr
                key={r.batch.id}
                onClick={() => onOpenBatch(r.batch.id)}
                className="text-[10.5px] text-[#0f172a] cursor-pointer hover:bg-[#f6f9fc] transition"
                title={`Open ${r.batch.name}`}
              >
                <td className="py-2.5 pr-2">
                  <button type="button" onClick={(e) => { e.stopPropagation(); onOpenBatch(r.batch.id); }} className="relative after:absolute after:-inset-x-1 after:-inset-y-2.5 font-medium hover:text-[#0a66d8] cursor-pointer">
                    {r.batch.name}
                  </button>
                </td>
                <td className="py-2.5 pr-2 tabular-nums">{r.batch.students}</td>
                <td className="py-2.5 pr-2 font-medium text-[#0a66d8] tabular-nums">{r.attendance === null ? '—' : `${r.attendance}%`}</td>
                <td className="py-2.5 pr-2">
                  <span className="flex items-center gap-2">
                    <span className="w-[54px] h-[3px] rounded-full bg-[#e6eef9] overflow-hidden shrink-0">
                      <span className="block h-full rounded-full bg-[#0a66d8]" style={{ width: `${r.batch.progress}%` }} />
                    </span>
                    <span className="tabular-nums">{r.batch.progress}%</span>
                  </span>
                </td>
                <td className="py-2.5 text-center tabular-nums">{r.toReview}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {report.topProgress && (
        <p className="mt-2 text-[10px] font-medium text-[#0a66d8]">
          {report.topProgress.name} leads learning progress at {report.topProgress.progress}%.
        </p>
      )}
    </section>
  );
}

function AttendanceAcross({ report }) {
  const enrolled = report.days[0]?.enrolled;
  return (
    <section className={`${cardClass} p-3.5 sm:p-4 min-w-0`}>
      <h2 className="text-[14px] font-semibold text-[#0f172a]">Attendance across all batches</h2>
      <p className="mt-0.5 text-[10.5px] text-[#475569]">Present students · {enrolled ? `out of ${enrolled} enrolled` : 'share of enrolled'} each day</p>
      {report.days.length === 0 ? (
        <p className="mt-6 mb-4 text-center text-[11px] text-[#64748b]">No classes recorded this week.</p>
      ) : (
        <ul className="mt-3 space-y-2.5">
          {report.days.map((d) => (
            <li key={d.iso} className="flex items-center gap-3 text-[10.5px]" title={`${d.present} of ${d.enrolled} present`}>
              <span className="w-[38px] shrink-0 text-[#475569]">{d.label.short}</span>
              <span className="flex-1 h-[5px] rounded-full bg-[#e6eef9] overflow-hidden">
                <span className="block h-full rounded-full bg-[#0a66d8]" style={{ width: `${d.rate}%` }} />
              </span>
              <span className="w-[26px] text-right font-medium text-[#0a66d8] tabular-nums">{d.rate}%</span>
            </li>
          ))}
        </ul>
      )}
      {report.emptyDays.length > 0 && (
        <p className="mt-3 text-[10px] text-[#64748b]">
          {report.emptyDays.map((d) => d.label.weekdayShort).join(', ')} · No classes scheduled
        </p>
      )}
    </section>
  );
}

/* ---------- bottom row ---------- */

function MiniStat({ value, label, icon: Icon, tone }) {
  return (
    <div className={`rounded-lg px-2.5 py-2 min-w-0 ${tone.box}`}>
      <div className="flex items-start justify-between gap-2">
        <span className={`text-[20px] font-semibold leading-none tabular-nums ${tone.text}`}>{value}</span>
        <Icon className={`w-3 h-3 shrink-0 ${tone.text}`} />
      </div>
      <p className="mt-1.5 text-[10px] text-[#475569] truncate">{label}</p>
    </div>
  );
}

function LearningCard({ learning }) {
  return (
    <section className={`${cardClass} p-3.5 min-w-0`}>
      <h2 className="text-[13.5px] font-semibold text-[#0f172a]">Learning beyond attendance</h2>
      <div className="mt-2.5 grid grid-cols-2 gap-2">
        <MiniStat value={`${learning.avgProgress}%`} label="Overall progress" icon={RefreshCw} tone={{ box: 'bg-[#eaf3fe]', text: 'text-[#0a66d8]' }} />
        <MiniStat value={`${learning.avgScore}%`} label="Avg. test score" icon={Target} tone={{ box: 'bg-[#f1ecfd]', text: 'text-[#6d28d9]' }} />
      </div>
      <p className="mt-2.5 inline-flex items-center gap-1 text-[10px] font-medium text-[#15803d]">
        <TrendingUp className="w-2.5 h-2.5" />
        Progress +{learning.progressDelta} pts · Test score +{learning.scoreDelta} pts
      </p>
      <p className="mt-0.5 text-[10px] text-[#475569]">
        {learning.learningHours} learning hours · {learning.testsCompleted} tests completed
      </p>
    </section>
  );
}

function ReviewCard({ review, onReview }) {
  return (
    <section className={`${cardClass} p-3.5 min-w-0`}>
      <h2 className="text-[13.5px] font-semibold text-[#0f172a]">Your review queue</h2>
      <div className="mt-2.5 grid grid-cols-2 gap-2">
        <MiniStat value={review.reviewed} label="Reviewed" icon={CircleCheck} tone={{ box: 'bg-[#e6f6ec]', text: 'text-[#15803d]' }} />
        <button type="button" onClick={onReview} className="text-left cursor-pointer rounded-lg hover:ring-2 hover:ring-[#fcd9b6] transition" aria-label={`${review.awaiting} awaiting review, open assignments`}>
          <MiniStat value={review.awaiting} label="Awaiting review" icon={Hourglass} tone={{ box: 'bg-[#fff2e5]', text: 'text-[#ea7a16]' }} />
        </button>
      </div>
      <div className="mt-2.5 h-[3px] rounded-full bg-[#e6eef9] overflow-hidden">
        <div className="h-full rounded-full bg-[#0a66d8]" style={{ width: `${review.reviewedPct}%` }} />
      </div>
      <p className="mt-1.5 text-[10px] font-medium text-[#dc2626]">
        {review.reviewedPct}% reviewed · {review.stale} waiting over 48 hours
      </p>
      <p className="mt-0.5 text-[10px] text-[#475569]">
        {review.published} new assignment{review.published === 1 ? '' : 's'} published this week.
      </p>
    </section>
  );
}

function SpotlightCard({ spotlight, onOpenStudents }) {
  const row = (s, tone) =>
    s && (
      <button
        type="button"
        onClick={onOpenStudents}
        className={`w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left cursor-pointer transition ${tone.box}`}
      >
        <InitialsAvatar name={s.name} size="w-7 h-7" text="text-[10px]" />
        <span className="min-w-0">
          <span className="block text-[10.5px] font-medium text-[#0f172a] truncate">{s.name} · {s.batch}</span>
          <span className={`block text-[10px] truncate ${tone.text}`}>{s.detail}</span>
        </span>
      </button>
    );
  return (
    <section className={`${cardClass} p-3.5 min-w-0`}>
      <h2 className="text-[13.5px] font-semibold text-[#0f172a]">Student spotlight</h2>
      <div className="mt-2.5 space-y-2">
        {row(spotlight.top, { box: 'bg-[#e9f7ee] hover:bg-[#ddf2e5]', text: 'text-[#15803d]' })}
        {row(spotlight.attention, { box: 'bg-[#fdeeee] hover:bg-[#fbe2e2]', text: 'text-[#dc2626]' })}
      </div>
    </section>
  );
}

function FocusNext({ items }) {
  if (!items.length) return null;
  return (
    <section className="rounded-xl bg-[#eaf3fe] border border-[#d9e9fb] px-3.5 sm:px-4 py-3.5">
      <h2 className="text-[13.5px] font-semibold text-[#0a66d8]">Where to focus next</h2>
      <div className="mt-2.5 grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6">
        {items.map((f) => (
          <div key={f.title} className="min-w-0">
            <p className="text-[10.5px] font-medium text-[#0f172a]">{f.title}</p>
            <p className="mt-0.5 text-[10.5px] text-[#475569]">{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- page ---------- */

export default function TutorWeeklyReportPage({ week, onChangeWeek, onBack, onOpenBatch, onNavigate }) {
  // Reading the report on every render keeps it in step with attendance saved elsewhere in the session.
  const report = getWeeklyReport(week);
  const step = (n) => onChangeWeek(addDays(week, n * 7));
  const { stats } = report;

  return (
    <div className="space-y-4">
      {/* Title card for tablet / mobile (the desktop header bar shows it at lg+) */}
      <div className="lg:hidden bg-white rounded-xl border border-[#e8eef6] px-3.5 py-3">
        <Title report={report} onBack={onBack} />
      </div>

      <div className="flex flex-col xl:flex-row xl:items-center gap-3 xl:gap-6">
        <WeekStepper label={report.label} onPrev={() => step(-1)} onNext={() => step(1)} />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 flex-1 xl:max-w-[640px] xl:ml-auto">
          <StatTile value={stats.students} label="Students" icon={Users} tone={{ box: 'bg-[#eef5ff] border-[#dcebff]', text: 'text-[#0a66d8]' }} />
          <StatTile value={stats.batches} label="Active batches" icon={LayoutGrid} tone={{ box: 'bg-[#f4efff] border-[#e6dcfd]', text: 'text-[#6d28d9]' }} />
          <StatTile value={stats.classesHeld} label="Live classes held" icon={Video} tone={{ box: 'bg-[#fff3ea] border-[#fde0c9]', text: 'text-[#ea6a16]' }} />
          <StatTile value={stats.submissions} label="Submissions received" icon={ClipboardCheck} tone={{ box: 'bg-[#eaf7ef] border-[#d3eedc]', text: 'text-[#15803d]' }} />
        </div>
      </div>

      <AttendancePulse report={report} />

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-4">
        <BatchCompare report={report} onOpenBatch={onOpenBatch} />
        <AttendanceAcross report={report} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <LearningCard learning={report.learning} />
        <ReviewCard review={report.review} onReview={() => onNavigate('assignments')} />
        <div className="md:col-span-2 xl:col-span-1">
          <SpotlightCard spotlight={report.spotlight} onOpenStudents={() => onNavigate('students')} />
        </div>
      </div>

      <FocusNext items={report.focus} />
    </div>
  );
}
