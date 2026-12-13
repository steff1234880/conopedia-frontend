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
    <svg viewBox="0 0 130 110" className="w-[78px] h-[66px]" aria-hidden="true">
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
      className={`rounded-lg border px-2.5 py-2 min-w-0 transition hover:-translate-y-px hover:shadow-[0_6px_16px_-12px_rgba(15,23,42,0.3)] ${
        highlight || 'bg-white border-[#e8eef6]'
      }`}
    >
      <div className="flex items-center gap-1.5">
        <Icon className={`w-4 h-4 shrink-0 ${iconClass}`} strokeWidth={2.2} />
        <span className={`text-[19px] font-semibold leading-none ${highlight ? iconClass : 'text-[#0f172a]'}`}>{value}</span>
      </div>
      <p className="mt-1.5 text-[10.5px] leading-tight text-[#475569] truncate">{label}</p>
    </div>
  );
}

function OverviewGroup({ title, children, cols }) {
  return (
    <div className="min-w-0">
      <p className="text-[11.5px] text-[#475569] mb-1.5">{title}</p>
      <div className={`grid ${cols} gap-2`}>{children}</div>
    </div>
  );
}

function LiveClassCard({ cls, onAction }) {
  const live = cls.status === 'live';
  return (
    <Card className={`relative overflow-hidden p-3.5 flex flex-col border-l-[3px] ${live ? 'border-l-[#ef4444]' : 'border-l-[#0a66d8]'}`}>
      <div className="flex items-start justify-between gap-2">
        <p className="text-[15px] font-semibold text-[#0f172a]">{cls.time}</p>
        {live ? (
          <Badge tone="live">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444] animate-pulse" /> Live
          </Badge>
        ) : (
          <Badge tone="upcoming">Upcoming</Badge>
        )}
      </div>
      <p className="mt-1 text-[13.5px] text-[#0f172a]">{cls.title}</p>
      <p className="mt-0.5 text-[11.5px] font-medium text-[#0a66d8]">{cls.batch}</p>
      <div className="mt-2 flex items-center gap-2">
        <InitialsAvatar name={cls.instructor.name} size="w-7 h-7" text="text-[10px]" />
        <div className="min-w-0">
          <p className="text-[12px] text-[#0f172a] leading-tight">{cls.instructor.name}</p>
          <p className="text-[10.5px] text-[#64748b]">{cls.slot}</p>
        </div>
      </div>
      <div className="mt-auto pt-2.5 flex items-center justify-between gap-2">
        <p className={`text-[10.5px] font-medium ${live ? 'text-[#dc2626]' : 'text-[#0a66d8]'}`}>
          {live ? `${cls.joined} of ${cls.capacity} students joined` : `${cls.scheduled} students scheduled`}
        </p>
        <button
          type="button"
          onClick={() => onAction(cls)}
          className={`h-8 px-3 rounded-lg text-white text-[12.5px] font-medium shrink-0 transition active:scale-[0.97] cursor-pointer ${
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
    <Card className="p-3.5 hover:shadow-[0_8px_22px_-16px_rgba(15,23,42,0.3)] transition">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-9 h-9 rounded-lg bg-[#eaf3ff] flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5 text-[#2f7de1]" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-medium text-[#64748b]">{batch.program}</p>
            <p className="text-[15px] font-semibold text-[#0f172a] leading-tight">{batch.name}</p>
          </div>
        </div>
        <ProgressRing value={batch.progress} />
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-2">
        <AvatarStack names={roster.length ? roster : ['A B', 'C D', 'E F']} extra={`${batch.students} students`} />
        <LinkButton icon={ArrowRight} onClick={() => onView(batch)}>
          View batch
        </LinkButton>
      </div>
    </Card>
  );
}

function SpotlightRow({ name, eyebrow, eyebrowClass, detail, trailing }) {
  return (
    <Card className="px-3 py-2.5 flex items-center gap-2.5">
      <InitialsAvatar name={name} size="w-9 h-9" text="text-[12px]" />
      <div className="min-w-0 flex-1">
        <p className={`text-[10px] ${eyebrowClass}`}>{eyebrow}</p>
        <p className="text-[13.5px] font-semibold text-[#0f172a] truncate leading-tight">{name}</p>
        <p className="text-[10.5px] text-[#475569] truncate">{detail}</p>
      </div>
      {trailing}
    </Card>
  );
}

export default function TutorDashboardPage({ onNavigate, onOpenWeeklyReport, onCreateAssignment, onScheduleClass, notify }) {
  const { students: st, batches: bt, sessions } = learningOverview;
  const myBatches = batches.filter((b) => b.status === 'In progress').slice(0, 2);
  const topStudent = students.find((s) => s.name === spotlight.top.name);
  const attentionStudent = students.find((s) => s.name === spotlight.attention.name);

  return (
    <div className="space-y-5">
      {/* Welcome */}
      <section>
        <p className="text-[10px] font-medium uppercase tracking-wide text-[#64748b]">{formatToday()}</p>
        <h2 className="mt-0.5 text-[21px] sm:text-[23px] font-semibold leading-tight tracking-[-0.02em] text-[#0f172a]">
          Hello, {tutorProfile.firstName} <span role="img" aria-label="waving hand">👋</span>
        </h2>
        <p className="mt-0.5 text-[12.5px] text-[#475569]">Here is what&apos;s happening across your classes today.</p>
      </section>

      {/* Weekly banner */}
      <section className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#0b5fd0] via-[#1670e0] to-[#1f86ef] text-white px-4 sm:px-5 py-3.5 shadow-[0_12px_30px_-22px_rgba(11,95,208,0.8)]">
        <div className="absolute -right-16 -bottom-24 w-60 h-60 rounded-full bg-white/8" />
        <div className="absolute right-40 -top-20 w-44 h-44 rounded-full bg-white/5" />
        <div className="relative flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-[10.5px] font-semibold text-white/90">NEW · Latest app update</p>
            <h3 className="mt-0.5 text-[17px] font-semibold">Your week, at a glance</h3>
            <p className="mt-0.5 text-[12px] text-white/90">Review your batch&apos;s attendance in one clear weekly register.</p>
          </div>
          <div className="hidden md:block shrink-0">
            <BannerIllustration />
          </div>
          <button
            type="button"
            onClick={onOpenWeeklyReport}
            className="shrink-0 self-start sm:self-auto inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-lg bg-white text-[#0a66d8] text-[12.5px] font-semibold hover:bg-[#f0f6ff] active:scale-[0.98] transition cursor-pointer"
          >
            View weekly report <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Learning overview */}
      <section>
        <h2 className="text-[15px] sm:text-[16px] font-semibold text-[#0f172a] mb-2">Learning overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[3fr_3fr_2fr] gap-3 sm:gap-x-5">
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
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_330px] gap-x-5 gap-y-5">
        <div className="min-w-0 space-y-5">
          <section>
            <SectionHeader
              title="Today’s live classes"
              action={<LinkButton onClick={() => onNavigate('schedule')}>See all →</LinkButton>}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {myBatches.map((b) => (
                <BatchCard key={b.id} batch={b} onView={() => onNavigate('batches')} />
              ))}
            </div>
          </section>
        </div>

        <aside className="min-w-0 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-x-5 gap-y-5 content-start">
          <section>
            <h2 className="text-[15px] sm:text-[16px] font-semibold text-[#0f172a] mb-2.5">Create something</h2>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onCreateAssignment}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[#0a66d8] text-white text-[13px] font-medium hover:bg-[#0858bd] active:scale-[0.98] transition cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Assignment
              </button>
              <button
                type="button"
                onClick={onScheduleClass}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-white border border-[#cfe0f6] text-[#0a66d8] text-[13px] font-medium hover:bg-[#f2f7fe] active:scale-[0.98] transition cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" /> Live class
              </button>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('assignments')}
              className="group mt-3 w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white border border-[#e8eef6] text-left hover:border-[#bcd5f3] hover:shadow-[0_6px_18px_-14px_rgba(15,23,42,0.35)] transition cursor-pointer"
            >
              <span className="w-8 h-8 rounded-lg bg-[#fff4eb] flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4 text-[#f97316]" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-[13.5px] font-semibold text-[#0f172a] leading-tight">{submissionsSummary.toReview} submissions to review</span>
                <span className="block text-[10.5px] text-[#475569] mt-0.5">{submissionsSummary.overdue} are overdue · Let&apos;s catch up</span>
              </span>
              <ArrowRight className="w-4 h-4 text-[#334155] group-hover:translate-x-0.5 transition" />
            </button>
          </section>

          <section>
            <SectionHeader
              title="Student spotlight"
              subtitle="This month · Within each student’s batch"
              action={<LinkButton onClick={() => onNavigate('students')}>View students</LinkButton>}
            />
            <div className="space-y-2">
              <SpotlightRow
                name={topStudent?.name || spotlight.top.name}
                eyebrow="Top performer"
                eyebrowClass="text-[#475569]"
                detail={spotlight.top.detail}
                trailing={<span className="text-[12.5px] font-semibold text-[#16a34a]">{spotlight.top.value}</span>}
              />
              <SpotlightRow
                name={attentionStudent?.name || spotlight.attention.name}
                eyebrow="Needs attention"
                eyebrowClass="font-medium text-[#dc2626]"
                detail={spotlight.attention.detail}
                trailing={<LinkButton onClick={() => onNavigate('students')}>Review</LinkButton>}
              />
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
