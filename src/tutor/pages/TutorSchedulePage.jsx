import React, { useMemo, useState } from 'react';
import { Clock3, Video, ClipboardCheck, MessageCircle, Plus } from 'lucide-react';
import { SCHEDULE_SESSIONS, WEEK_DAYS, LIVE_CLASSES_TODAY } from '../tutorMockData';
import { FilterTabs, InitialsAvatar, PrimaryButton, EmptyState } from '../TutorUi';

const TYPE_STYLES = {
  'Live class': { icon: Video, tone: 'bg-[#eaf3ff] text-[#0066cc]', bar: 'border-l-[#0066cc]' },
  Assessment: { icon: ClipboardCheck, tone: 'bg-[#f6f2ff] text-[#6d28d9]', bar: 'border-l-[#7c3aed]' },
  'Office hours': { icon: MessageCircle, tone: 'bg-[#ecf8f7] text-[#0f766e]', bar: 'border-l-[#0d9488]' },
};

export default function TutorSchedulePage({ onCreateLiveClass, onToast }) {
  const [todayIndex] = useState(() => (new Date().getDay() + 6) % 7);
  const [selectedDay, setSelectedDay] = useState(() => WEEK_DAYS[todayIndex]);
  const [typeTab, setTypeTab] = useState('all');

  const sessionsForDay = useMemo(
    () =>
      SCHEDULE_SESSIONS.filter(
        (s) => s.day === selectedDay && (typeTab === 'all' || s.type === typeTab)
      ),
    [selectedDay, typeTab]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 -mt-1">
        <p className="text-[14px] text-[#475569]">Plan live classes, assessments and office hours for the week.</p>
        <PrimaryButton onClick={onCreateLiveClass} className="self-start sm:self-auto">
          <Plus className="w-4 h-4" />
          Schedule class
        </PrimaryButton>
      </div>

      {/* Week strip */}
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2.5" role="tablist" aria-label="Day of week">
        {WEEK_DAYS.map((d, i) => {
          const count = SCHEDULE_SESSIONS.filter((s) => s.day === d).length;
          const active = d === selectedDay;
          return (
            <button
              key={d}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedDay(d)}
              className={`rounded-2xl border py-2.5 sm:py-3.5 flex flex-col items-center gap-1 transition cursor-pointer ${
                active
                  ? 'bg-[#0066cc] border-[#0066cc] text-white shadow-[0_6px_16px_rgba(0,102,204,0.25)]'
                  : 'bg-white border-[#e6ebf2] text-[#0f172a] hover:border-[#cfe0f5]'
              }`}
            >
              <span className={`text-[11px] sm:text-[12px] ${active ? 'text-white/85' : 'text-[#64748b]'}`}>{d}</span>
              {i === todayIndex && (
                <span className={`text-[9px] font-semibold ${active ? 'text-white' : 'text-[#0066cc]'}`}>TODAY</span>
              )}
              <span className="text-[13px] sm:text-[15px] font-semibold">{count}</span>
              <span className={`hidden sm:block text-[10px] ${active ? 'text-white/80' : 'text-[#94a3b8]'}`}>
                {count === 1 ? 'session' : 'sessions'}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_340px] gap-6">
        <section aria-label={`Sessions on ${selectedDay}`} className="space-y-4 min-w-0">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <h2 className="text-[19px] font-semibold">{selectedDay} sessions</h2>
            <FilterTabs
              label="Session type"
              active={typeTab}
              onChange={setTypeTab}
              tabs={[
                { id: 'all', label: 'All' },
                { id: 'Live class', label: 'Live classes' },
                { id: 'Assessment', label: 'Assessments' },
                { id: 'Office hours', label: 'Office hours' },
              ]}
            />
          </div>

          {sessionsForDay.length === 0 ? (
            <EmptyState title={`Nothing scheduled for ${selectedDay}`} body="Pick another day or schedule a new class." />
          ) : (
            <ul className="space-y-3">
              {sessionsForDay.map((s) => {
                const style = TYPE_STYLES[s.type];
                const Icon = style.icon;
                return (
                  <li
                    key={s.id}
                    className={`rounded-2xl bg-white border border-[#e6ebf2] border-l-[3px] ${style.bar} shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-4 flex flex-col sm:flex-row sm:items-center gap-4`}
                  >
                    <div className="sm:w-[92px] shrink-0">
                      <p className="text-[16px] font-semibold text-[#0f172a]">{s.time}</p>
                      <p className="text-[11.5px] text-[#64748b] flex items-center gap-1 mt-0.5">
                        <Clock3 className="w-3.5 h-3.5" /> {s.duration}
                      </p>
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10.5px] font-semibold ${style.tone}`}>
                        <Icon className="w-3 h-3" /> {s.type}
                      </span>
                      <h3 className="mt-1.5 text-[15px] font-medium text-[#0f172a]">{s.title}</h3>
                      <div className="mt-1.5 flex items-center gap-2 text-[12px] text-[#475569]">
                        <InitialsAvatar name={s.instructor} size="w-6 h-6" textSize="text-[9px]" />
                        <span>{s.instructor}</span>
                        <span className="text-[#cbd5e1]">·</span>
                        <span className="text-[#0066cc]">{s.batch}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToast(`“${s.title}” details — preview only.`)}
                      className="h-9 px-4 rounded-full border border-[#cfe0f5] text-[#0066cc] text-[13px] font-medium hover:bg-[#f5f9ff] transition cursor-pointer self-start sm:self-auto"
                    >
                      View details
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <aside aria-label="Today at a glance" className="space-y-3">
          <h2 className="text-[19px] font-semibold">Today’s live classes</h2>
          {LIVE_CLASSES_TODAY.map((lc) => (
            <div key={lc.id} className="rounded-2xl bg-white border border-[#eef2f7] p-4">
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-semibold">{lc.time}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[9.5px] font-semibold tracking-[0.04em] ${
                    lc.status === 'live' ? 'bg-[#fff1f2] text-[#ef4444]' : 'bg-[#eaf3ff] text-[#0066cc]'
                  }`}
                >
                  {lc.status === 'live' ? 'LIVE' : 'UPCOMING'}
                </span>
              </div>
              <p className="mt-1.5 text-[13.5px] text-[#0f172a]">{lc.title}</p>
              <p className="text-[12px] text-[#0066cc] mt-0.5">
                {lc.batch} · {lc.program}
              </p>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
