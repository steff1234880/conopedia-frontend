import React, { useState } from 'react';
import {
  UserRound,
  BadgeCheck,
  Clock3,
  Box,
  ShieldCheck,
  Package,
  CalendarCheck,
  CalendarClock,
  ArrowRight,
  Plus,
  Play,
  FileText,
  GraduationCap,
} from 'lucide-react';
import {
  TUTOR_PROFILE,
  LEARNING_OVERVIEW,
  LIVE_CLASSES_TODAY,
  BATCHES,
  STUDENTS,
  STUDENT_SPOTLIGHT,
  WEEKLY_REGISTER,
} from '../tutorMockData';
import { InitialsAvatar, AvatarStack, ProgressRing, Modal, PrimaryButton } from '../TutorUi';

function formatToday() {
  const now = new Date();
  const weekday = now.toLocaleDateString('en-GB', { weekday: 'long' }).toUpperCase();
  const day = String(now.getDate()).padStart(2, '0');
  const month = now.toLocaleDateString('en-GB', { month: 'long' }).toUpperCase();
  return `${weekday}, ${day} ${month}`;
}

function CalendarIllustration() {
  return (
    <svg viewBox="0 0 140 110" className="w-[118px] h-[94px] sm:w-[132px] sm:h-[104px]" aria-hidden="true">
      <ellipse cx="72" cy="101" rx="34" ry="5" fill="#0b3f8f" opacity="0.25" />
      <path d="M8 22 l3 -7 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 z" fill="#bfdbfe" opacity="0.85" />
      <circle cx="128" cy="18" r="5" fill="#dbeafe" />
      <circle cx="16" cy="76" r="3.5" fill="#86efac" />
      <g transform="rotate(-8 64 56)">
        <rect x="22" y="20" width="84" height="74" rx="12" fill="#eef5ff" />
        <path d="M22 32 a12 12 0 0 1 12 -12 h60 a12 12 0 0 1 12 12 v8 h-84 z" fill="#5b9cf5" />
        <rect x="40" y="12" width="7" height="16" rx="3.5" fill="#dbeafe" />
        <rect x="80" y="12" width="7" height="16" rx="3.5" fill="#dbeafe" />
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <rect
              key={`${r}-${c}`}
              x={36 + c * 20}
              y={50 + r * 13}
              width="13"
              height="7"
              rx="2.5"
              fill={r === 0 && c === 2 ? '#86efac' : '#bcd5fb'}
            />
          ))
        )}
      </g>
      <circle cx="98" cy="76" r="21" fill="#22c55e" />
      <circle cx="98" cy="76" r="21" fill="url(#tutorCheckShine)" />
      <path d="M88 76 l7 7 l13 -14" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <radialGradient id="tutorCheckShine" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function StatTile({ icon: Icon, iconClass, value, valueClass = 'text-[#0f172a]', label, highlight }) {
  return (
    <div
      className={`rounded-2xl border px-3 sm:px-3.5 py-3 sm:py-3.5 min-h-[76px] flex flex-col justify-between ${
        highlight || 'bg-white border-[#e6ebf2]'
      }`}
    >
      <div className="flex items-center gap-2">
        <Icon className={`w-[18px] h-[18px] sm:w-5 sm:h-5 shrink-0 ${iconClass}`} strokeWidth={2.2} />
        <span className={`text-[22px] sm:text-[26px] leading-none font-semibold tracking-[-0.01em] ${valueClass}`}>
          {value}
        </span>
      </div>
      <span className="mt-2 text-[11px] text-[#475569] leading-tight">{label}</span>
    </div>
  );
}

function SectionHeader({ title, actionLabel, onAction }) {
  return (
    <div className="flex items-center justify-between gap-3 mb-3">
      <h2 className="text-[19px] font-semibold text-[#0f172a]">{title}</h2>
      {actionLabel && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center gap-1 text-[13px] font-medium text-[#0066cc] hover:underline cursor-pointer"
        >
          {actionLabel}
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

export default function TutorDashboardPage({
  onNavigate,
  onCreateAssignment,
  onCreateLiveClass,
  onOpenAssignmentsToReview,
  onToast,
  pendingReviewCount,
  overdueCount,
}) {
  const [reportOpen, setReportOpen] = useState(false);
  const { students, batches, sessions } = LEARNING_OVERVIEW;
  const myBatches = BATCHES.filter((b) => b.status === 'In progress').slice(0, 2);
  const [todayLabel] = useState(formatToday);

  const studentNamesFor = (batchName) =>
    STUDENTS.filter((s) => s.batch === batchName)
      .map((s) => s.name)
      .concat(['Riya Shah', 'Tom Abraham', 'Lena George']);

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <section>
        <p className="text-[11px] font-medium tracking-[0.02em] text-[#475569]">{todayLabel}</p>
        <h2 className="mt-2 text-[28px] sm:text-[31px] font-semibold tracking-[-0.015em] text-[#0f172a] flex items-center gap-2">
          Hello, {TUTOR_PROFILE.firstName}
          <span role="img" aria-label="waving hand" className="text-[26px]">
            👋
          </span>
        </h2>
        <p className="mt-2 text-[14px] text-[#475569]">Here is what&apos;s happening across your classes today.</p>
      </section>

      {/* Weekly banner */}
      <section
        aria-label="Weekly overview"
        className="relative overflow-hidden rounded-[22px] bg-gradient-to-r from-[#0a5ccf] via-[#1170de] to-[#1a7fe6] text-white px-5 sm:px-6 py-6 sm:py-7 flex flex-col md:flex-row md:items-center gap-5"
      >
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-white/[0.06]"
        />
        <div
          aria-hidden="true"
          className="absolute right-40 -bottom-32 w-72 h-72 rounded-full bg-white/[0.04]"
        />
        <div className="relative flex-1 min-w-0">
          <p className="text-[10.5px] font-semibold tracking-[0.02em] text-white/90">NEW · Latest app update</p>
          <h3 className="mt-3 text-[22px] sm:text-[24px] font-semibold tracking-[-0.01em]">Your week, at a glance</h3>
          <p className="mt-2 text-[13px] text-white/90">
            Review your batch&apos;s attendance in one clear weekly register.
          </p>
        </div>
        <div className="relative flex items-center justify-between md:justify-end gap-4 sm:gap-8">
          <CalendarIllustration />
          <button
            type="button"
            onClick={() => setReportOpen(true)}
            className="h-11 px-5 rounded-xl bg-white text-[#0066cc] text-[13px] font-semibold inline-flex items-center gap-2 whitespace-nowrap shadow-[0_6px_18px_rgba(6,40,100,0.18)] hover:bg-[#f2f7ff] transition cursor-pointer md:min-w-[222px] justify-center"
          >
            View weekly report
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Learning overview */}
      <section aria-labelledby="learning-overview-heading">
        <h2 id="learning-overview-heading" className="text-[19px] font-semibold text-[#0f172a]">
          Learning overview
        </h2>
        <div className="mt-4 grid grid-cols-1 xl:grid-cols-[3fr_3fr_2fr] gap-5 xl:gap-6">
          <div>
            <p className="text-[12px] text-[#475569] mb-2.5">Student overview</p>
            <div className="grid grid-cols-3 gap-2">
              <StatTile
                icon={UserRound}
                iconClass="text-[#3b82f6] fill-[#3b82f6]"
                value={students.total}
                valueClass="text-[#0066cc]"
                label="Total students"
                highlight="bg-[#f0f6ff] border-[#dbe9fb]"
              />
              <StatTile icon={BadgeCheck} iconClass="text-[#22c55e]" value={students.finished} label="Finished" />
              <StatTile icon={Clock3} iconClass="text-[#f59e0b]" value={students.inProgress} label="In progress" />
            </div>
          </div>
          <div>
            <p className="text-[12px] text-[#475569] mb-2.5">Batch overview</p>
            <div className="grid grid-cols-3 gap-2">
              <StatTile
                icon={Box}
                iconClass="text-[#7c3aed] fill-[#a78bfa]"
                value={batches.total}
                valueClass="text-[#6d28d9]"
                label="Total batches"
                highlight="bg-[#f6f2ff] border-[#ebe4fb]"
              />
              <StatTile icon={ShieldCheck} iconClass="text-[#10b981] fill-[#a7f3d0]" value={batches.finished} label="Finished" />
              <StatTile icon={Package} iconClass="text-[#f59e0b] fill-[#fde68a]" value={batches.inProgress} label="In progress" />
            </div>
          </div>
          <div>
            <p className="text-[12px] text-[#475569] mb-2.5">Session overview</p>
            <div className="grid grid-cols-2 gap-2">
              <StatTile
                icon={CalendarCheck}
                iconClass="text-[#0d9488]"
                value={sessions.conducted}
                valueClass="text-[#0f766e]"
                label="Conducted"
                highlight="bg-[#ecf8f7] border-[#d5efec]"
              />
              <StatTile icon={CalendarClock} iconClass="text-[#2563eb]" value={sessions.upcoming} label="Upcoming" />
            </div>
          </div>
        </div>
      </section>

      {/* Two-column body */}
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_360px] gap-x-8 gap-y-8 pt-2">
        <div className="space-y-8 min-w-0">
          {/* Today's live classes */}
          <section aria-label="Today's live classes">
            <SectionHeader title="Today’s live classes" actionLabel="See all" onAction={() => onNavigate('schedule')} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {LIVE_CLASSES_TODAY.map((lc) => {
                const isLive = lc.status === 'live';
                return (
                  <article
                    key={lc.id}
                    className={`rounded-2xl bg-white border border-[#e6ebf2] border-l-[3px] ${
                      isLive ? 'border-l-[#ef4444]' : 'border-l-[#0066cc]'
                    } shadow-[0_2px_10px_rgba(15,23,42,0.04)] p-4 flex flex-col`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[18px] font-medium text-[#0f172a] tracking-[-0.01em]">{lc.time}</span>
                      {isLive ? (
                        <span className="mt-1 px-2 py-0.5 rounded-full bg-[#fff1f2] text-[#ef4444] text-[9.5px] font-semibold tracking-[0.04em]">
                          LIVE
                        </span>
                      ) : (
                        <span className="mt-1 px-2 py-0.5 rounded-full bg-[#eaf3ff] text-[#0066cc] text-[9.5px] font-semibold tracking-[0.04em]">
                          UPCOMING
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 text-[14.5px] text-[#0f172a]">{lc.title}</h3>
                    <p className="mt-1.5 text-[12px] text-[#0066cc]">
                      {lc.batch} · {lc.program}
                    </p>
                    <div className="mt-2 flex items-center gap-2.5">
                      <InitialsAvatar name={lc.instructor} size="w-8 h-8" textSize="text-[10px]" />
                      <div className="min-w-0">
                        <p className="text-[12px] text-[#0f172a]">{lc.instructor}</p>
                        <p className="text-[10px] text-[#64748b]">{lc.note}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-3">
                      <span className={`text-[10.5px] ${isLive ? 'text-[#ef4444]' : 'text-[#0066cc]'}`}>{lc.footer}</span>
                      <button
                        type="button"
                        onClick={() =>
                          onToast(
                            isLive
                              ? `Opening “${lc.title}” — live classroom preview only.`
                              : `“${lc.title}” starts ${lc.note.replace('Today · ', 'at ')}.`
                          )
                        }
                        className={`h-8 px-4 rounded-full text-white text-[13.5px] font-medium transition cursor-pointer shrink-0 ${
                          isLive ? 'bg-[#ef4444] hover:bg-[#dc2626]' : 'bg-[#0066cc] hover:bg-[#0058b3]'
                        }`}
                      >
                        {isLive ? 'Open class' : 'View class'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* My batches */}
          <section aria-label="My batches">
            <SectionHeader title="My batches" actionLabel="See all" onAction={() => onNavigate('batches')} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myBatches.map((b) => (
                <article
                  key={b.id}
                  className="rounded-2xl bg-white border border-[#eef2f7] shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-4 sm:p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-12 h-12 rounded-xl bg-[#eef5ff] flex items-center justify-center shrink-0">
                        <GraduationCap className="w-7 h-7 text-[#3b82f6]" fill="#bfdbfe" strokeWidth={1.7} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] text-[#475569]">{b.program}</p>
                        <h3 className="text-[18px] font-medium text-[#0f172a]">{b.name}</h3>
                      </div>
                    </div>
                    <div className="flex flex-col items-center">
                      <ProgressRing percent={b.progress} size={46} stroke={4} />
                      <span className="mt-1 text-[10px] text-[#475569]">Progress</span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <AvatarStack names={studentNamesFor(b.name)} />
                      <span className="text-[12.5px] text-[#475569]">{b.students} students</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('batches', { batchId: b.id })}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#0066cc] hover:underline cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                      View batch
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Right column */}
        <div className="space-y-8 min-w-0">
          <section aria-label="Create something">
            <h2 className="text-[19px] font-semibold text-[#0f172a] mb-3">Create something</h2>
            <div className="flex flex-wrap gap-3">
              <PrimaryButton onClick={onCreateAssignment} className="h-11">
                <Plus className="w-4 h-4" />
                Assignment
              </PrimaryButton>
              <button
                type="button"
                onClick={onCreateLiveClass}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-white border border-[#cfe0f5] text-[#0066cc] text-[13px] font-medium hover:bg-[#f5f9ff] transition cursor-pointer"
              >
                <Play className="w-4 h-4" />
                Live class
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenAssignmentsToReview}
              className="mt-6 w-full rounded-2xl bg-white border border-[#eef2f7] shadow-[0_2px_10px_rgba(15,23,42,0.03)] px-5 py-4 flex items-center gap-4 text-left hover:border-[#cfe0f5] transition cursor-pointer"
            >
              <FileText className="w-6 h-6 text-[#f97316] shrink-0" strokeWidth={1.6} />
              <span className="flex-1 min-w-0">
                <span className="block text-[15px] font-medium text-[#0f172a]">
                  {pendingReviewCount} submissions to review
                </span>
                <span className="block text-[11.5px] text-[#475569] mt-0.5">
                  {overdueCount} are overdue · Let&apos;s catch up
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-[#0f172a] shrink-0" />
            </button>
          </section>

          <section aria-label="Student spotlight">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-[19px] font-semibold text-[#0f172a]">Student spotlight</h2>
                <p className="mt-2 text-[10.5px] text-[#475569]">This month · Within each student&apos;s batch</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('students')}
                className="text-[13px] font-medium text-[#0066cc] hover:underline cursor-pointer shrink-0 mt-1"
              >
                View students
              </button>
            </div>
            <div className="mt-3 space-y-3">
              {STUDENT_SPOTLIGHT.map((sp) => {
                const isTop = sp.kind === 'top';
                return (
                  <article
                    key={sp.id}
                    className="rounded-2xl bg-white border border-[#eef2f7] shadow-[0_2px_10px_rgba(15,23,42,0.03)] px-4 py-3.5 flex items-center gap-3"
                  >
                    <InitialsAvatar name={sp.name} size="w-10 h-10" textSize="text-xs" />
                    <div className="flex-1 min-w-0">
                      <p className={`text-[9.5px] ${isTop ? 'text-[#475569]' : 'text-[#dc2626]'}`}>{sp.label}</p>
                      <p className="text-[15px] font-medium text-[#0f172a] truncate">{sp.name}</p>
                      <p className="text-[9.5px] text-[#475569] truncate">{sp.detail}</p>
                    </div>
                    {isTop ? (
                      <span className="text-[12px] font-semibold text-[#16a34a]">{sp.metric}</span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onNavigate('students', { query: sp.name })}
                        className="text-[13.5px] font-medium text-[#0066cc] hover:underline cursor-pointer"
                      >
                        Review
                      </button>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* Weekly attendance register (UI preview) */}
      <Modal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        title="Weekly attendance register"
        subtitle={`${WEEKLY_REGISTER.week} · Sample data for preview`}
        width="max-w-2xl"
        footer={<PrimaryButton onClick={() => setReportOpen(false)}>Done</PrimaryButton>}
      >
        <div className="overflow-x-auto -mx-1">
          <table className="w-full min-w-[480px] text-[13px]">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-[0.04em] text-[#64748b]">
                <th className="py-2 px-1 font-semibold">Batch</th>
                {WEEKLY_REGISTER.dayLabels.map((d) => (
                  <th key={d} className="py-2 px-1 font-semibold text-center">
                    {d}
                  </th>
                ))}
                <th className="py-2 px-1 font-semibold text-right">Average</th>
              </tr>
            </thead>
            <tbody>
              {WEEKLY_REGISTER.rows.map((row) => (
                <tr key={row.batch} className="border-t border-[#eef2f7]">
                  <td className="py-3 px-1 font-semibold text-[#0f172a]">{row.batch}</td>
                  {row.days.map((v, i) => (
                    <td key={i} className="py-3 px-1 text-center">
                      {v === null ? (
                        <span className="text-[#cbd5e1]">—</span>
                      ) : (
                        <span
                          className={`inline-block min-w-[44px] px-2 py-0.5 rounded-full text-[11.5px] font-semibold ${
                            v >= 85
                              ? 'bg-[#ecfdf5] text-[#047857]'
                              : v >= 75
                              ? 'bg-[#eaf3ff] text-[#0066cc]'
                              : 'bg-[#fff7ed] text-[#c2410c]'
                          }`}
                        >
                          {v}%
                        </span>
                      )}
                    </td>
                  ))}
                  <td className="py-3 px-1 text-right font-semibold text-[#0f172a]">{row.average}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Modal>
    </div>
  );
}
