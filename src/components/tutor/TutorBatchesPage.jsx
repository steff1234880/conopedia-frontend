import React, { useState } from 'react';
import { GraduationCap, CalendarDays, Users, Clock3, ArrowRight } from 'lucide-react';
import { batches, students } from './tutorMockData';
import { Card, PageHeading, FilterChips, ProgressRing, ProgressBar, Badge, AvatarStack, Modal, EmptyState, InitialsAvatar, SecondaryButton } from './TutorUI';

const FILTERS = ['All', 'In progress', 'Completed'];

function Detail({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon className="w-4 h-4 text-[#64748b] mt-0.5 shrink-0" />
      <div className="min-w-0">
        <p className="text-[11px] text-[#64748b]">{label}</p>
        <p className="text-[13px] text-[#0f172a] font-medium">{value}</p>
      </div>
    </div>
  );
}

export default function TutorBatchesPage({ onScheduleClass }) {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const list = batches.filter((b) => filter === 'All' || b.status === filter);
  const roster = selected ? students.filter((s) => s.batch === selected.name) : [];

  return (
    <div>
      <PageHeading
        eyebrow="Workspace"
        title="Batches"
        description={`${batches.length} batches · ${batches.filter((b) => b.status === 'In progress').length} in progress`}
        actions={<SecondaryButton icon={CalendarDays} onClick={onScheduleClass}>Schedule class</SecondaryButton>}
      />

      <div className="mb-5">
        <FilterChips options={FILTERS} value={filter} onChange={setFilter} />
      </div>

      {list.length === 0 ? (
        <Card><EmptyState title="No batches here" body="Try a different filter." /></Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {list.map((b) => {
            const names = students.filter((s) => s.batch === b.name).map((s) => s.name);
            const done = b.status === 'Completed';
            return (
              <Card key={b.id} className="p-5 flex flex-col hover:shadow-[0_10px_28px_-16px_rgba(15,23,42,0.3)] transition">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-11 h-11 rounded-xl bg-[#eaf3ff] flex items-center justify-center shrink-0">
                      <GraduationCap className="w-6 h-6 text-[#2f7de1]" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-[#334155]">{b.program}</p>
                      <p className="text-[18px] font-semibold text-[#0f172a]">{b.name}</p>
                    </div>
                  </div>
                  <ProgressRing value={b.progress} size={48} />
                </div>

                <div className="mt-4">
                  <Badge tone={done ? 'completed' : 'upcoming'}>{b.status}</Badge>
                </div>

                <div className="mt-4 mb-5 grid grid-cols-2 gap-3.5">
                  <Detail icon={CalendarDays} label="Duration" value={`${b.startDate.slice(0, 6)} – ${b.endDate.slice(0, 6)}`} />
                  <Detail icon={Clock3} label="Next session" value={b.nextSession} />
                </div>

                <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-[#f1f5f9]">
                  <AvatarStack names={names.length ? names : ['A B', 'C D', 'E F']} extra={`${b.students} students`} />
                  <button
                    type="button"
                    onClick={() => setSelected(b)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0a66d8] hover:underline underline-offset-4 cursor-pointer"
                  >
                    View <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal open={!!selected} title={selected ? `${selected.name} · ${selected.program}` : ''} onClose={() => setSelected(null)}>
        {selected && (
          <div>
            <div className="flex items-center gap-3 mb-5">
              <InitialsAvatar name={selected.instructor.name} size="w-10 h-10" />
              <div>
                <p className="text-[14px] font-medium text-[#0f172a]">{selected.instructor.name}</p>
                <p className="text-[12px] text-[#64748b]">{selected.schedule}</p>
              </div>
            </div>
            <div className="mb-5">
              <div className="flex justify-between text-[12.5px] mb-1.5">
                <span className="text-[#475569]">Course progress</span>
                <span className="font-semibold text-[#0f172a]">{selected.progress}%</span>
              </div>
              <ProgressBar value={selected.progress} />
            </div>
            <div className="grid grid-cols-2 gap-4 mb-5">
              <Detail icon={CalendarDays} label="Start date" value={selected.startDate} />
              <Detail icon={CalendarDays} label="End date" value={selected.endDate} />
              <Detail icon={Users} label="Students" value={selected.students} />
              <Detail icon={Clock3} label="Next session" value={selected.nextSession} />
            </div>
            <p className="text-[13px] font-semibold text-[#0f172a] mb-2">Roster preview</p>
            {roster.length === 0 ? (
              <p className="text-[13px] text-[#64748b]">No roster preview available for this batch.</p>
            ) : (
              <ul className="divide-y divide-[#f1f5f9]">
                {roster.map((s) => (
                  <li key={s.id} className="flex items-center gap-3 py-2.5">
                    <InitialsAvatar name={s.name} size="w-8 h-8" text="text-[11px]" />
                    <span className="flex-1 text-[13.5px] text-[#0f172a]">{s.name}</span>
                    <span className="text-[12.5px] font-medium text-[#475569]">{s.score}%</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
