import React from 'react';
import {
  ArrowRight,
  UserRound,
  BadgeCheck,
  Clock3,
  Box,
  ShieldCheck,
  Package,
  CalendarCheck2,
  CalendarClock,
  Plus,
  Play,
  FileText,
  GraduationCap,
} from 'lucide-react';
import {
  tutorProfile,
  learningOverview,
  todaysClasses,
  batches,
  students,
  spotlight,
  submissionsSummary,
} from './tutorMockData';
import { Card, SectionHeader, LinkButton, ProgressRing, Badge, AvatarStack, InitialsAvatar } from './TutorUI';

function formatToday() {
  const d = new Date();
  const weekday = d.toLocaleDateString('en-GB', { weekday: 'long' });
  const day = String(d.getDate()).padStart(2, '0');
  const month = d.toLocaleDateString('en-GB', { month: 'long' });
  return `${weekday}, ${day} ${month}`;
}

function BannerIllustration() {
  return (
    <svg viewBox="0 0 130 110" className="w-[118px] h-[100px]" aria-hidden="true">
      <circle cx="10" cy="24" r="3" fill="#bfe1ff" />
      <path d="M14 10 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#d6ecff" />
      <circle cx="104" cy="22" r="5" fill="#e8f4ff" />
      <circle cx="16" cy="78" r="3.5" fill="#9ee6b8" />
      <ellipse cx="66" cy="100" rx="34" ry="6" fill="#ffffff" opacity="0.25" />
      <g transform="rotate(-10 60 55)">
        <rect x="22" y="20" width="72" height="70" rx="12" fill="#ffffff" />
        <rect x="22" y="20" width="72" height="20" rx="12" fill="#cfe5ff" />
        <rect x="22" y="32" width="72" height="8" fill="#cfe5ff" />
        <rect x="36" y="12" width="7" height="16" rx="3.5" fill="#3b82f6" />
        <rect x="72" y="12" width="7" height="16" rx="3.5" fill="#3b82f6" />
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <rect key={`${r}-${c}`} x={34 + c * 17} y={48 + r * 12} width="11" height="7" rx="2" fill={r === 1 && c === 0 ? '#93c5fd' : '#dbeafe'} />
          ))
        )}
      </g>
      <circle cx="90" cy="74" r="20" fill="#22c55e" stroke="#ffffff" strokeWidth="4" />
      <path d="M80 74 l7 7 13 -14" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StatTile({ icon: Icon, iconClass, value, label, highlight }) {
  return (
    <div
      className={`rounded-2xl border p-3.5 sm:p-4 min-w-0 transition hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-12px_rgba(15,23,42,0.25)] ${
        highlight || 'bg-white border-[#e8eef6]'
      }`}
    >
      <div className="flex items-center gap-2">
        <Icon className={`w-5 h-5 shrink-0 ${iconClass}`} strokeWidth={2.2} />
        <span className={`text-[24px] sm:text-[26px] font-semibold leading-none ${highlight ? iconClass : 'text-[#0f172a]'}`}>{value}</span>
      </div>
      <p className="mt-2.5 text-[11.5px] leading-tight text-[#475569]">{label}</p>
    </div>
  );
}

function OverviewGroup({ title, children, cols }) {
  return (
    <div className="min-w-0">
      <p className="text-[12.5px] text-[#475569] mb-2.5">{title}</p>
      <div className={`grid ${cols} gap-2.5`}>{children}</div>
    </div>
  );
}

function LiveClassCard({ cls, onAction }) {
  const live = cls.status === 'live';
  return (
    <Card className={`relative overflow-hidden p-4 sm:p-5 flex flex-col ${live ? 'border-l-[3px] border-l-[#ef4444]' : 'border-l-[3px] border-l-[#0a66d8]'}`}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-[18px] sm:text-[19px] font-medium text-[#0f172a]">{cls.time}</p>
        {live ? (
          <Badge tone="live">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444] animate-pulse" /> Live
          </Badge>
        ) : (
          <Badge tone="upcoming">Upcoming</Badge>
        )}
      </div>
      <p className="mt-3 text-[15px] text-[#0f172a]">{cls.title}</p>
      <p className="mt-2 text-[12.5px] font-medium text-[#0a66d8]">{cls.batch}</p>
      <div className="mt-2.5 flex items-center gap-2.5">
        <InitialsAvatar name={cls.instructor.name} size="w-8 h-8" text="text-[11px]" />
        <div className="min-w-0">
          <p className="text-[12.5px] text-[#0f172a]">{cls.instructor.name}</p>
          <p className="text-[10.5px] text-[#64748b]">{cls.slot}</p>
        </div>
      </div>
      <div className="mt-auto pt-4 flex items-end justify-between gap-3">
        <p className={`text-[11px] font-medium ${live ? 'text-[#dc2626]' : 'text-[#0a66d8]'}`}>
          {live ? `${cls.joined} of ${cls.capacity} students joined` : `${cls.scheduled} students scheduled`}
        </p>
        <button
          type="button"
          onClick={() => onAction(cls)}
          className={`h-9 px-4 rounded-xl text-white text-[14px] font-medium shrink-0 transition active:scale-[0.97] cursor-pointer ${
            live ? 'bg-[#ef4444] hover:bg-[#dc2626]' : 'bg-[#0a66d8] hover:bg-[#0858bd]'
          }`}
        >
          {live ? 'Open class' : 'View class'}
        </button>
      </div>
    </Card>
  );
}

function BatchCard({ batch, onView }) {
  const roster = students.filter((s) => s.batch === batch.name).map((s) => s.name);
  return (
    <Card className="p-4 sm:p-5 hover:shadow-[0_10px_28px_-16px_rgba(15,23,42,0.3)] transition">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <span className="w-11 h-11 rounded-xl bg-[#eaf3ff] flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6 text-[#2f7de1]" />
          </span>
          <div className="min-w-0">
            <p className="text-[10.5px] font-medium text-[#334155]">{batch.program}</p>
            <p className="text-[18px] font-medium text-[#0f172a] mt-0.5">{batch.name}</p>
          </div>
        </div>
        <div className="flex flex-col items-center">
          <ProgressRing value={batch.progress} size={46} />
          <span className="text-[10.5px] text-[#475569] mt-1">Progress</span>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 flex-wrap">
        <AvatarStack names={roster.length ? roster : ['A B', 'C D', 'E F']} extra={`${batch.students} students`} />
        <LinkButton icon={ArrowRight} onClick={() => onView(batch)}>
          View batch
        </LinkButton>
      </div>
    </Card>
  );
}

export default function TutorDashboardPage({ onNavigate, onCreateAssignment, onScheduleClass, notify }) {
  const { students: st, batches: bt, sessions } = learningOverview;
  const myBatches = batches.filter((b) => b.status === 'In progress').slice(0, 2);
  const topStudent = students.find((s) => s.name === spotlight.top.name);
  const attentionStudent = students.find((s) => s.name === spotlight.attention.name);

  return (
    <div>
      {/* Welcome */}
      <section className="mb-6 sm:mb-7">
        <p className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">{formatToday()}</p>
        <h2 className="mt-2 text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em] text-[#0f172a]">
          Hello, {tutorProfile.firstName} <span role="img" aria-label="waving hand">👋</span>
        </h2>
        <p className="mt-2 text-[14px] text-[#475569]">Here is what&apos;s happening across your classes today.</p>
      </section>

      {/* Weekly banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0b5fd0] via-[#1670e0] to-[#1f86ef] text-white px-5 sm:px-6 py-6 mb-8 sm:mb-9 shadow-[0_18px_40px_-24px_rgba(11,95,208,0.8)]">
        <div className="absolute -right-16 -bottom-24 w-72 h-72 rounded-full bg-white/8" />
        <div className="absolute right-40 -top-20 w-56 h-56 rounded-full bg-white/5" />
        <div className="relative flex flex-col md:flex-row md:items-center gap-5">
          <div className="flex-1 min-w-0">
            <p className="text-[10.5px] font-semibold text-white/90">NEW · Latest app update</p>
            <h3 className="mt-2 text-[22px] sm:text-[24px] font-semibold">Your week, at a glance</h3>
            <p className="mt-2 text-[13px] text-white/90">Review your batch&apos;s attendance in one clear weekly register.</p>
          </div>
          <div className="hidden sm:block shrink-0">
            <BannerIllustration />
          </div>
          <button
            type="button"
            onClick={() => onNavigate('schedule')}
            className="shrink-0 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-white text-[#0a66d8] text-[13.5px] font-semibold hover:bg-[#f0f6ff] active:scale-[0.98] transition cursor-pointer md:min-w-[222px]"
          >
            View weekly report <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Learning overview */}
      <section className="mb-10 sm:mb-12">
        <h2 className="text-[19px] sm:text-[20px] font-semibold text-[#0f172a] mb-3.5">Learning overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[3fr_3fr_2fr] gap-5 sm:gap-x-6 xl:gap-10">
          <OverviewGroup title="Student overview" cols="grid-cols-3">
            <StatTile icon={UserRound} iconClass="text-[#2f7de1]" value={st.total} label="Total students" highlight="bg-[#eef5ff] border-[#dcebff]" />
            <StatTile icon={BadgeCheck} iconClass="text-[#16a34a]" value={st.finished} label="Finished" />
            <StatTile icon={Clock3} iconClass="text-[#f59e0b]" value={st.inProgress} label="In progress" />
          </OverviewGroup>
          <OverviewGroup title="Batch overview" cols="grid-cols-3">
            <StatTile icon={Box} iconClass="text-[#7c3aed]" value={bt.total} label="Total batches" highlight="bg-[#f4efff] border-[#e9e0ff]" />
            <StatTile icon={ShieldCheck} iconClass="text-[#0d9488]" value={bt.finished} label="Finished" />
            <StatTile icon={Package} iconClass="text-[#f59e0b]" value={bt.inProgress} label="In progress" />
          </OverviewGroup>
          <OverviewGroup title="Session overview" cols="grid-cols-2">
            <StatTile icon={CalendarCheck2} iconClass="text-[#0d9488]" value={sessions.conducted} label="Conducted" highlight="bg-[#e7f6f5] border-[#d3efed]" />
            <StatTile icon={CalendarClock} iconClass="text-[#2f7de1]" value={sessions.upcoming} label="Upcoming" />
          </OverviewGroup>
        </div>
      </section>

      {/* Main two-column area */}
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_345px] gap-x-8 gap-y-10">
        <div className="min-w-0 space-y-10">
          <section>
            <SectionHeader
              title="Today’s live classes"
              action={<LinkButton onClick={() => onNavigate('schedule')}>See all →</LinkButton>}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-7">
              {todaysClasses.map((cls) => (
                <LiveClassCard
                  key={cls.id}
                  cls={cls}
                  onAction={(c) =>
                    notify(c.status === 'live' ? `Opening “${c.title}” classroom (demo)` : `“${c.title}” starts ${c.slot.replace('Today · ', 'at ')}`)
                  }
                />
              ))}
            </div>
          </section>

          <section>
            <SectionHeader title="My batches" action={<LinkButton onClick={() => onNavigate('batches')}>See all →</LinkButton>} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myBatches.map((b) => (
                <BatchCard key={b.id} batch={b} onView={() => onNavigate('batches')} />
              ))}
            </div>
          </section>
        </div>

        <aside className="min-w-0 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-x-6 gap-y-10 content-start">
          <section>
            <h2 className="text-[19px] sm:text-[20px] font-semibold text-[#0f172a] mb-3.5">Create something</h2>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onCreateAssignment}
                className="inline-flex items-center gap-2 h-11 px-4 rounded-xl bg-[#0a66d8] text-white text-[14.5px] font-medium hover:bg-[#0858bd] active:scale-[0.98] transition cursor-pointer"
              >
                <Plus className="w-4.5 h-4.5" /> Assignment
              </button>
              <button
                type="button"
                onClick={onScheduleClass}
                className="inline-flex items-center gap-2 h-11 px-4 rounded-xl bg-white border border-[#cfe0f6] text-[#0a66d8] text-[14.5px] font-medium hover:bg-[#f2f7fe] active:scale-[0.98] transition cursor-pointer"
              >
                <Play className="w-4 h-4" /> Live class
              </button>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('assignments')}
              className="group mt-7 w-full flex items-center gap-3.5 p-4 rounded-2xl bg-white border border-[#e8eef6] text-left hover:border-[#bcd5f3] hover:shadow-[0_8px_24px_-16px_rgba(15,23,42,0.35)] transition cursor-pointer"
            >
              <FileText className="w-6 h-6 text-[#f97316] shrink-0" strokeWidth={1.8} />
              <span className="flex-1 min-w-0">
                <span className="block text-[15.5px] font-medium text-[#0f172a]">{submissionsSummary.toReview} submissions to review</span>
                <span className="block text-[11.5px] text-[#475569] mt-0.5">{submissionsSummary.overdue} are overdue · Let&apos;s catch up</span>
              </span>
              <ArrowRight className="w-5 h-5 text-[#334155] group-hover:translate-x-0.5 transition" />
            </button>
          </section>

          <section>
            <SectionHeader
              title="Student spotlight"
              subtitle="This month · Within each student’s batch"
              action={<LinkButton onClick={() => onNavigate('students')}>View students</LinkButton>}
            />
            <div className="space-y-3">
              <Card className="p-4 flex items-center gap-3.5">
                <InitialsAvatar name={topStudent?.name || spotlight.top.name} size="w-11 h-11" />
                <div className="min-w-0 flex-1">
                  <p className="text-[10.5px] text-[#475569]">Top performer</p>
                  <p className="text-[16px] font-medium text-[#0f172a] truncate">{spotlight.top.name}</p>
                  <p className="text-[10.5px] text-[#475569] truncate">{spotlight.top.detail}</p>
                </div>
                <span className="text-[13px] font-semibold text-[#16a34a]">{spotlight.top.value}</span>
              </Card>
              <Card className="p-4 flex items-center gap-3.5">
                <InitialsAvatar name={attentionStudent?.name || spotlight.attention.name} size="w-11 h-11" />
                <div className="min-w-0 flex-1">
                  <p className="text-[10.5px] font-medium text-[#dc2626]">Needs attention</p>
                  <p className="text-[16px] font-medium text-[#0f172a] truncate">{spotlight.attention.name}</p>
                  <p className="text-[10.5px] text-[#475569] truncate">{spotlight.attention.detail}</p>
                </div>
                <LinkButton onClick={() => onNavigate('students')}>Review</LinkButton>
              </Card>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
