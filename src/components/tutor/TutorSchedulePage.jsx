import React, { useState } from 'react';
import { Plus, Clock3, CalendarCheck2, CalendarClock, Video } from 'lucide-react';
import { weekDays, scheduleSessions, learningOverview } from './tutorMockData';
import { Card, PageHeading, PrimaryButton, Badge, EmptyState, StatCard } from './TutorUI';

const STATUS = {
  live: { tone: 'live', label: 'Live', bar: 'border-l-[#ef4444]' },
  upcoming: { tone: 'upcoming', label: 'Upcoming', bar: 'border-l-[#0a66d8]' },
  completed: { tone: 'completed', label: 'Done', bar: 'border-l-[#16a34a]' },
};

const TODAY = 'fri';

function SessionCard({ s, onOpen }) {
  const st = STATUS[s.status];
  return (
    <button
      type="button"
      onClick={() => onOpen(s)}
      className={`w-full text-left bg-white rounded-lg border border-[#e8eef6] border-l-[3px] ${st.bar} px-2.5 py-2 hover:shadow-[0_6px_16px_-12px_rgba(15,23,42,0.35)] transition cursor-pointer`}
    >
      <div className="flex flex-wrap-reverse items-center justify-between gap-x-1.5 gap-y-1">
        <span className="text-[10.5px] font-medium text-[#475569] flex items-center gap-1 whitespace-nowrap">
          <Clock3 className="w-3 h-3" /> {s.time}
        </span>
        <Badge tone={st.tone}>{st.label}</Badge>
      </div>
      <p className="mt-1 text-[12.5px] font-medium text-[#0f172a] leading-snug">{s.title}</p>
      <p className="mt-0.5 text-[11px] text-[#0a66d8] font-medium">{s.batch} · <span className="text-[#64748b] font-normal">{s.type}</span></p>
    </button>
  );
}

export default function TutorSchedulePage({ onScheduleClass, notify }) {
  const [day, setDay] = useState(TODAY);
  const { sessions } = learningOverview;
  const daySessions = scheduleSessions.filter((s) => s.day === day);
  const thisWeek = scheduleSessions.length;
  const completed = scheduleSessions.filter((s) => s.status === 'completed').length;

  const open = (s) =>
    notify(s.status === 'live' ? `Opening “${s.title}” classroom (demo)` : s.status === 'completed' ? `Recording for “${s.title}” (demo)` : `“${s.title}” is scheduled for ${s.time}`);

  return (
    <div>
      <PageHeading
        eyebrow="Workspace"
        title="Schedule"
        description="Week of 05 – 10 October"
        actions={<PrimaryButton icon={Plus} onClick={onScheduleClass}>Schedule live class</PrimaryButton>}
      />

      {/* Weekly register summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-4">
        <StatCard icon={CalendarCheck2} iconClass="text-[#0d9488]" value={sessions.conducted} label="Conducted (total)" />
        <StatCard icon={CalendarClock} iconClass="text-[#2f7de1]" value={sessions.upcoming} label="Upcoming (total)" />
        <StatCard icon={Video} iconClass="text-[#7c3aed]" value={thisWeek} label="Sessions this week" />
        <StatCard icon={Clock3} iconClass="text-[#f59e0b]" value={`${Math.round((completed / thisWeek) * 100)}%`} label="Week completed" />
      </div>

      {/* Day selector (mobile/tablet) */}
      <div className="xl:hidden">
        <div className="grid grid-cols-6 gap-1.5 mb-3">
          {weekDays.map((d) => {
            const active = d.key === day;
            return (
              <button
                key={d.key}
                type="button"
                onClick={() => setDay(d.key)}
                className={`relative rounded-lg py-1.5 flex flex-col items-center border transition cursor-pointer ${
                  active ? 'bg-[#0a66d8] border-[#0a66d8] text-white' : 'bg-white border-[#e8eef6] text-[#334155] hover:border-[#9fc3ee]'
                }`}
              >
                <span className={`text-[10px] ${active ? 'text-white/85' : 'text-[#64748b]'}`}>{d.label}</span>
                <span className="text-[14px] font-semibold leading-tight">{d.date}</span>
                {d.key === TODAY && <span className={`absolute top-1 right-1.5 w-1 h-1 rounded-full ${active ? 'bg-white' : 'bg-[#0a66d8]'}`} />}
              </button>
            );
          })}
        </div>
        {daySessions.length === 0 ? (
          <Card><EmptyState title="No sessions" body="Nothing is scheduled for this day." /></Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {daySessions.map((s) => <SessionCard key={s.id} s={s} onOpen={open} />)}
          </div>
        )}
      </div>

      {/* Week board (desktop) */}
      <div className="hidden xl:grid grid-cols-6 gap-2">
        {weekDays.map((d) => {
          const items = scheduleSessions.filter((s) => s.day === d.key);
          const isToday = d.key === TODAY;
          return (
            <div key={d.key} className={`rounded-xl p-2 ${isToday ? 'bg-[#e8f1fd]' : 'bg-[#eef2f7]/60'}`}>
              <div className="px-1 pb-1.5 flex items-baseline justify-between">
                <span className={`text-[11.5px] font-semibold ${isToday ? 'text-[#0a66d8]' : 'text-[#475569]'}`}>{d.label}</span>
                <span className={`text-[15px] font-semibold ${isToday ? 'text-[#0a66d8]' : 'text-[#0f172a]'}`}>{d.date}</span>
              </div>
              <div className="space-y-1.5">
                {items.length === 0 ? (
                  <p className="text-[11px] text-[#94a3b8] px-1">No sessions</p>
                ) : (
                  items.map((s) => <SessionCard key={s.id} s={s} onOpen={open} />)
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
