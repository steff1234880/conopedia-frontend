import React, { useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, CircleCheck, CircleX, Clock3, Search, CalendarDays, GraduationCap, Check } from 'lucide-react';
import { InitialsAvatar } from './TutorUI';
import { getBatchRoster } from './tutorMockData';
import { ATTENDANCE_TODAY, countStatuses, dateParts, getWeek, weekLabel, classOn } from './attendanceStore';

/**
 * Batch attendance workflow (Tutor Board, UI only):
 *   Mark attendance  →  Save  →  Attendance saved  →  Edit attendance / Back to batch
 *   Mark attendance  →  Weekly report (register built from the saved mock records)
 * State lives in TutorBoard so the header actions and the page body stay in sync.
 */

const STATUS_UI = {
  present: { label: 'Present', icon: CircleCheck, on: 'bg-[#e3f5e9] border-[#bfe6cc] text-[#15803d]', chip: 'bg-[#e6f6ec] text-[#15803d]' },
  absent: { label: 'Absent', icon: CircleX, on: 'bg-[#fde8e8] border-[#f8c9c9] text-[#dc2626]', chip: 'bg-[#fdeaea] text-[#dc2626]' },
  excused: { label: 'Excused', icon: Clock3, on: 'bg-[#efe9fd] border-[#d9ccfa] text-[#6d28d9]', chip: 'bg-[#f1ecfd] text-[#6d28d9]' },
};

/* ---------- shared pieces ---------- */

function BackButton({ onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-8 h-8 -ml-1 rounded-full flex items-center justify-center text-[#475569] hover:bg-[#f1f5f9] hover:text-[#0a66d8] cursor-pointer shrink-0"
      aria-label={label}
    >
      <ArrowLeft className="w-4 h-4" />
    </button>
  );
}

function Stepper({ label, onPrev, onNext, prevLabel, nextLabel, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-1 h-10 px-1.5 rounded-full bg-white border border-[#e8eef6] ${className}`}>
      <button type="button" onClick={onPrev} aria-label={prevLabel} className="w-7 h-7 rounded-full flex items-center justify-center text-[#0f172a] hover:bg-[#f1f5f9] cursor-pointer">
        <ChevronLeft className="w-4 h-4" />
      </button>
      <span className="px-2 text-[15px] sm:text-[16px] font-semibold text-[#0f172a] whitespace-nowrap tabular-nums" aria-live="polite">
        {label}
      </span>
      <button type="button" onClick={onNext} aria-label={nextLabel} className="w-7 h-7 rounded-full flex items-center justify-center text-[#0f172a] hover:bg-[#f1f5f9] cursor-pointer">
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

function CountChip({ status, value }) {
  const ui = STATUS_UI[status];
  const Icon = ui.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 h-10 px-3 rounded-xl ${ui.chip}`}>
      <Icon className="w-3.5 h-3.5" />
      <span className="text-[16px] font-semibold leading-none tabular-nums">{value}</span>
      <span className="text-[10.5px] font-medium">{ui.label}</span>
    </span>
  );
}

function HeaderActions({ onMarkAll, onReset, onSave, compact = false }) {
  const h = compact ? 'h-8 text-[12px]' : 'h-9 text-[12.5px]';
  return (
    <div className={`flex items-center ${compact ? 'gap-1.5 flex-wrap' : 'gap-2'}`}>
      <button type="button" onClick={onMarkAll} className={`${h} px-3 rounded-lg bg-white border border-[#cfe0f6] text-[#0a66d8] font-medium hover:bg-[#f2f7fe] transition cursor-pointer whitespace-nowrap`}>
        Mark all present
      </button>
      <button type="button" onClick={onReset} className={`${h} px-2.5 rounded-lg text-[#0a66d8] font-medium hover:bg-[#f2f7fe] transition cursor-pointer whitespace-nowrap`}>
        Reset statuses
      </button>
      <button
        type="button"
        onClick={onSave}
        className={`${h} px-3.5 rounded-lg bg-[#0a66d8] text-white font-medium shadow-[0_4px_12px_-6px_rgba(10,102,216,0.6)] hover:bg-[#0858bd] active:scale-[0.98] transition cursor-pointer whitespace-nowrap`}
      >
        Save attendance
      </button>
    </div>
  );
}

/* ---------- headers (desktop header bar, rendered by TutorLayout) ---------- */

function MarkTitle({ flow, onBack }) {
  const p = dateParts(flow.date);
  return (
    <div className="flex items-center gap-2.5 min-w-0">
      <BackButton onClick={onBack} label="Back to batch details" />
      <span className="w-9 h-9 rounded-lg bg-[#eaf3ff] flex items-center justify-center shrink-0">
        <GraduationCap className="w-5 h-5 text-[#2f7de1]" />
      </span>
      <div className="min-w-0">
        <p className="text-[16px] sm:text-[17px] font-semibold text-[#0f172a] leading-tight truncate">{flow.batch.name} · Mark attendance</p>
        <p className="text-[10.5px] text-[#475569]">{p.day} {p.month}, {p.weekday}</p>
      </div>
    </div>
  );
}

function WeeklyTitle({ flow, onBack }) {
  return (
    <div className="flex items-center gap-2.5 min-w-0">
      <BackButton onClick={onBack} label="Back to mark attendance" />
      <div className="min-w-0">
        <p className="text-[16px] sm:text-[17px] font-semibold text-[#0f172a] leading-tight">Weekly Report</p>
        <p className="text-[10.5px] text-[#475569] truncate">
          {weekLabel(flow.week)} · {flow.batch.name} · {flow.batch.program}
        </p>
      </div>
    </div>
  );
}

function SavedTitle({ flow }) {
  const p = dateParts(flow.savedDate);
  return (
    <p className="text-[16px] sm:text-[17px] font-semibold text-[#0f172a] leading-tight truncate">
      {flow.batch.name} · Attendance saved · {p.day} {p.monthShort}
    </p>
  );
}

export function AttendanceHeader({ flow, actions }) {
  if (flow.view === 'weekly') return <WeeklyTitle flow={flow} onBack={actions.backToMark} />;
  if (flow.view === 'saved') return <SavedTitle flow={flow} />;
  return (
    <div className="flex items-center justify-between gap-4 flex-1 min-w-0 mr-3">
      <MarkTitle flow={flow} onBack={actions.close} />
      <HeaderActions onMarkAll={actions.markAll} onReset={actions.reset} onSave={actions.save} />
    </div>
  );
}

/** Same header content as a card on tablet / mobile, where the top bar has no room. */
function MobileHeaderCard({ flow, actions }) {
  return (
    // The saved title lives in the standard header from sm up, so the card is only needed on phones there.
    <div className={`${flow.view === 'saved' ? 'sm:hidden' : 'lg:hidden'} bg-white rounded-xl border border-[#e8eef6] px-3.5 py-3 mb-3`}>
      {flow.view === 'weekly' && <WeeklyTitle flow={flow} onBack={actions.backToMark} />}
      {flow.view === 'saved' && <SavedTitle flow={flow} />}
      {flow.view === 'mark' && (
        <>
          <MarkTitle flow={flow} onBack={actions.close} />
          <div className="mt-2.5 pt-2.5 border-t border-[#f1f5f9]">
            <HeaderActions compact onMarkAll={actions.markAll} onReset={actions.reset} onSave={actions.save} />
          </div>
        </>
      )}
    </div>
  );
}

/* ---------- 1. Mark attendance ---------- */

function StatusOption({ status, selected, onSelect, name }) {
  const ui = STATUS_UI[status];
  const Icon = ui.icon;
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={`${name}: ${ui.label}`}
      className={`flex-1 sm:flex-none sm:w-[66px] h-[26px] px-1.5 rounded-md border inline-flex items-center justify-center gap-1 text-[10px] font-medium transition cursor-pointer ${
        selected ? ui.on : 'bg-[#f4f6f9] border-[#eceff3] text-[#475569] hover:bg-[#eef2f6]'
      }`}
    >
      <Icon className="w-3 h-3" />
      {ui.label}
    </button>
  );
}

function MarkAttendanceView({ flow, actions }) {
  const [query, setQuery] = useState('');
  const roster = getBatchRoster(flow.batch);
  const counts = countStatuses(flow.statuses);
  const unmarked = roster.length - counts.present - counts.absent - counts.excused;
  const q = query.trim().toLowerCase();
  const visible = q ? roster.filter((s) => s.name.toLowerCase().includes(q)) : roster;
  const p = dateParts(flow.date);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-4">
        <Stepper
          label={`${p.day} ${p.month}`}
          onPrev={() => actions.changeDate(-1)}
          onNext={() => actions.changeDate(1)}
          prevLabel="Previous day"
          nextLabel="Next day"
        />
        <div className="flex flex-wrap gap-2">
          <CountChip status="present" value={counts.present} />
          <CountChip status="absent" value={counts.absent} />
          <CountChip status="excused" value={counts.excused} />
        </div>
        <button
          type="button"
          onClick={actions.openWeekly}
          className="sm:ml-auto inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-white border border-[#cfe0f6] text-[12px] font-medium text-[#0a66d8] hover:bg-[#f2f7fe] transition cursor-pointer"
        >
          <CalendarDays className="w-3.5 h-3.5" />
          Weekly report
        </button>
      </div>

      <div className="bg-white rounded-xl border border-[#e8eef6] shadow-[0_1px_2px_rgba(15,23,42,0.04)] overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3.5 sm:px-4 py-3">
          <div className="relative w-full sm:max-w-[222px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#64748b] pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search student name"
              aria-label="Search student name"
              className="w-full h-[27px] pl-8 pr-3 rounded-full bg-[#f1f4f8] border border-[#e6ebf1] text-[11.5px] text-[#0f172a] placeholder:text-[#64748b] focus:outline-none focus:bg-white focus:border-[#0a66d8] focus:ring-3 focus:ring-[#0a66d8]/12 transition"
            />
          </div>
          <p className="text-[10.5px] text-[#475569]">
            {unmarked > 0 ? `${unmarked} of ${roster.length} not marked yet` : 'Select an attendance status for each student'}
          </p>
        </div>

        <div className="hidden sm:flex items-center justify-between px-4 h-[29px] bg-[#f6f8fb] border-y border-[#eef2f6] text-[10.5px] font-medium text-[#475569]">
          <span>Student</span>
          <span className="w-[206px]">Attendance options</span>
        </div>

        {visible.length === 0 ? (
          <p className="px-4 py-8 text-center text-[12px] text-[#64748b] border-t border-[#eef2f6] sm:border-t-0">No students match “{query}”.</p>
        ) : (
          <ul className="divide-y divide-[#eef2f6] border-t border-[#eef2f6] sm:border-t-0">
            {visible.map((s) => (
              <li key={s.id} className="px-3.5 sm:px-4 py-2.5 sm:py-0 sm:h-[42px] flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                <div className="flex items-center gap-2.5 flex-1 min-w-0">
                  <InitialsAvatar name={s.name} size="w-6 h-6" text="text-[10px]" />
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-medium text-[#0f172a] truncate leading-tight">{s.name}</p>
                    <p className="text-[10px] text-[#64748b] truncate">{s.program} · {s.batch}</p>
                  </div>
                </div>
                <div className="flex gap-1.5 sm:w-[206px]" role="group" aria-label={`Attendance for ${s.name}`}>
                  {['present', 'absent', 'excused'].map((st) => (
                    <StatusOption key={st} status={st} name={s.name} selected={flow.statuses[s.id] === st} onSelect={() => actions.setStatus(s.id, st)} />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        )}

        <p className="px-4 py-3 border-t border-[#eef2f6] text-[10px] text-[#475569]">
          Showing {visible.length} {visible.length === 1 ? 'student' : 'students'}
          {q ? ` of ${roster.length}` : ''} · Use Present, Absent or Excused to mark attendance
        </p>
      </div>
    </div>
  );
}

/* ---------- 2. Weekly attendance register ---------- */

function StatChip({ value, label, className }) {
  return (
    <span className={`inline-flex items-center gap-1.5 h-10 px-3 rounded-xl ${className}`}>
      <span className="text-[17px] font-semibold leading-none tabular-nums">{value}</span>
      <span className="text-[10px] font-medium">{label}</span>
    </span>
  );
}

function Legend() {
  const items = [
    ['present', 'text-[#15803d]'],
    ['absent', 'text-[#dc2626]'],
    ['excused', 'text-[#6d28d9]'],
  ];
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10.5px] text-[#475569]">
      {items.map(([st, tone]) => {
        const Icon = STATUS_UI[st].icon;
        return (
          <span key={st} className="inline-flex items-center gap-1">
            <Icon className={`w-3 h-3 ${tone}`} />
            {STATUS_UI[st].label}
          </span>
        );
      })}
      <span className="inline-flex items-center gap-1 text-[#64748b]">– No class</span>
    </div>
  );
}

const CELL_UI = {
  present: 'bg-[#e3f5e9] text-[#15803d]',
  absent: 'bg-[#fde8e8] text-[#dc2626]',
  excused: 'bg-[#efe9fd] text-[#6d28d9]',
};

function Cell({ status, name, day }) {
  if (!status) {
    return (
      <span className="h-[26px] rounded-md bg-[#f4f6f9] flex items-center justify-center text-[11px] text-[#94a3b8]" title={`${day}: no class`}>
        –
      </span>
    );
  }
  const Icon = STATUS_UI[status].icon;
  return (
    <span className={`h-[26px] rounded-md flex items-center justify-center ${CELL_UI[status]}`} title={`${name} · ${day}: ${STATUS_UI[status].label}`}>
      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
      <span className="sr-only">{STATUS_UI[status].label}</span>
    </span>
  );
}

function WeeklyReportView({ flow, actions }) {
  const roster = getBatchRoster(flow.batch);
  const week = getWeek(flow.batch, flow.week);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-4">
        <Stepper label={weekLabel(flow.week)} onPrev={() => actions.changeWeek(-1)} onNext={() => actions.changeWeek(1)} prevLabel="Previous week" nextLabel="Next week" />
        <div className="flex flex-wrap gap-2">
          <StatChip value={roster.length} label="Students" className="bg-[#e8f1fd] text-[#0a66d8]" />
          <StatChip value={week.rate === null ? '—' : `${week.rate}%`} label="Attendance" className="bg-[#f1ecfd] text-[#6d28d9]" />
          <StatChip value={week.classDays} label={week.classDays === 1 ? 'Class day' : 'Class days'} className="bg-[#e6f6ec] text-[#15803d]" />
        </div>
        <div className="w-full xl:w-auto xl:ml-auto">
          <Legend />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#e8eef6] shadow-[0_1px_2px_rgba(15,23,42,0.04)] relative overflow-x-auto">
        <table className="w-full min-w-[640px] border-separate border-spacing-x-2 border-spacing-y-0 px-1.5 pb-2">
          <thead>
            <tr>
              <th scope="col" className="sticky left-0 z-10 bg-white text-left pl-1 py-2.5 text-[10.5px] font-medium text-[#475569] w-[150px]">Student</th>
              {week.days.map((d) => {
                const today = d.iso === ATTENDANCE_TODAY;
                return (
                  <th key={d.iso} scope="col" className="py-2.5 font-normal">
                    <span className={`mx-auto flex flex-col items-center justify-center h-[30px] rounded-md ${today ? 'bg-[#e8f1fd] text-[#0a66d8]' : 'text-[#475569]'}`}>
                      <span className="text-[10.5px] leading-tight">{d.weekdayShort}</span>
                      <span className={`text-[11px] leading-tight ${today ? 'text-[#0a66d8] font-medium' : 'text-[#0f172a]'}`}>{d.dayNum}</span>
                    </span>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {roster.map((s) => (
              <tr key={s.id}>
                <th scope="row" className="sticky left-0 z-10 bg-white text-left pl-1 py-[9px] font-normal">
                  <span className="flex items-center gap-2 min-w-0">
                    <InitialsAvatar name={s.name} size="w-6 h-6" text="text-[10px]" />
                    <span className="min-w-0">
                      <span className="block text-[11px] font-medium text-[#0f172a] truncate leading-tight">{s.name}</span>
                      <span className="block text-[10px] text-[#64748b] truncate">{s.batch} · {s.program}</span>
                    </span>
                  </span>
                </th>
                {week.days.map((d) => (
                  <td key={d.iso} className="py-[9px]">
                    <Cell status={d.record ? d.record[s.id] : null} name={s.name} day={`${d.weekdayShort} ${d.dayNum}`} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-[10.5px] text-[#475569]">– No scheduled class · Icons show recorded status</p>
    </div>
  );
}

/* ---------- 3. Attendance saved ---------- */

function SavedIllustration() {
  return (
    <div className="relative w-[78px] h-[66px] mx-auto" aria-hidden="true">
      <span className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-[#7cc4f5]" />
      <span className="absolute right-0 top-1 w-2 h-2 rounded-full bg-[#9fd3f7]" />
      <span className="absolute left-1 bottom-5 w-1 h-1 rounded-full bg-[#4ade80]" />
      <span className="absolute left-3 top-0 text-[#7cc4f5] text-[10px] leading-none">✦</span>
      <span className="absolute left-2 right-2 bottom-0 h-2 rounded-full bg-[#dcefe4]" />
      <span className="absolute left-[14px] top-[6px] w-[40px] h-[42px] rounded-lg bg-white border-2 border-[#9cc8f3] shadow-[0_4px_10px_-4px_rgba(10,102,216,0.35)] overflow-hidden -rotate-6">
        <span className="block h-[10px] bg-[#7bb3ee]" />
        <span className="grid grid-cols-3 gap-[3px] p-[5px]">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="h-[5px] rounded-[1px] bg-[#cfe3f8]" />
          ))}
        </span>
      </span>
      <span className="absolute right-[6px] bottom-[6px] w-[28px] h-[28px] rounded-full bg-[#22c55e] ring-[3px] ring-white flex items-center justify-center shadow-md">
        <Check className="w-4 h-4 text-white" strokeWidth={3} />
      </span>
    </div>
  );
}

function AttendanceSavedView({ flow, actions }) {
  const p = dateParts(flow.savedDate);
  const cls = classOn(flow.batch, flow.savedDate);
  const counts = countStatuses(flow.statuses);

  return (
    <div className="py-4 sm:py-10 flex flex-col items-center">
      <div className="w-full max-w-[368px] bg-white rounded-2xl border border-[#eef2f6] shadow-[0_1px_2px_rgba(15,23,42,0.04)] px-5 sm:px-[84px] py-5 text-center">
        <SavedIllustration />
        <span className="mt-2 inline-flex items-center gap-1 h-[19px] px-2 rounded-full bg-[#e3f5e9] text-[10px] font-medium text-[#15803d]">
          <CircleCheck className="w-2.5 h-2.5" />
          Attendance saved
        </span>
        <div className="mt-2.5 rounded-xl bg-[#e6f6ec] px-3 py-2.5 flex items-center gap-3 text-left">
          <span className="text-[30px] font-semibold text-[#166534] leading-none tabular-nums">{p.day}</span>
          <span className="min-w-0">
            <span className="block text-[12px] font-medium text-[#0f172a]">{p.month} {p.year}</span>
            <span className="block text-[10.5px] text-[#15803d]">{p.weekday}</span>
          </span>
        </div>
        <p className="mt-3 text-[13px] font-medium text-[#0f172a]">{cls ? cls.title : flow.batch.nextSession}</p>
        <p className="mt-0.5 text-[10px] text-[#475569]">{flow.batch.name} · {flow.batch.program}</p>
        <p className="mt-3 text-[10px] text-[#475569]" title={`${counts.present} present · ${counts.absent} absent · ${counts.excused} excused`}>
          Attendance updated for this class date.
        </p>
      </div>
      <div className="mt-6 w-full max-w-[368px] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={actions.close}
          className="h-[29px] rounded-lg bg-[#0a66d8] text-white text-[11px] font-medium shadow-[0_4px_12px_-6px_rgba(10,102,216,0.6)] hover:bg-[#0858bd] active:scale-[0.98] transition cursor-pointer"
        >
          Back to batch details
        </button>
        <button
          type="button"
          onClick={actions.edit}
          className="h-[29px] rounded-lg bg-white border border-[#cfe0f6] text-[#0a66d8] text-[11px] font-medium hover:bg-[#f2f7fe] active:scale-[0.98] transition cursor-pointer"
        >
          Edit attendance
        </button>
      </div>
    </div>
  );
}

/* ---------- page ---------- */

export default function TutorAttendancePage({ flow, actions }) {
  return (
    <div>
      <MobileHeaderCard flow={flow} actions={actions} />
      {flow.view === 'mark' && <MarkAttendanceView key={`${flow.batch.id}-${flow.date}`} flow={flow} actions={actions} />}
      {flow.view === 'weekly' && <WeeklyReportView flow={flow} actions={actions} />}
      {flow.view === 'saved' && <AttendanceSavedView flow={flow} actions={actions} />}
    </div>
  );
}
