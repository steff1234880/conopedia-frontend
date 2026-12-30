import React, { useMemo, useState } from 'react';
import { Search, GraduationCap, CalendarDays, Clock3, UserRound, ArrowRight } from 'lucide-react';
import { BATCHES, STUDENTS } from '../tutorMockData';
import {
  FilterTabs,
  SearchField,
  ProgressRing,
  StatusPill,
  AvatarStack,
  InitialsAvatar,
  Modal,
  PrimaryButton,
  SecondaryButton,
  EmptyState,
} from '../TutorUi';

const PROGRAMS = ['All programs', 'NCLEX-RN', 'DHA'];

export default function TutorBatchesPage({ initialBatchId, onNavigate }) {
  const [statusTab, setStatusTab] = useState('all');
  const [program, setProgram] = useState('All programs');
  const [query, setQuery] = useState('');
  const [openBatchId, setOpenBatchId] = useState(initialBatchId || null);

  const counts = {
    all: BATCHES.length,
    progress: BATCHES.filter((b) => b.status === 'In progress').length,
    finished: BATCHES.filter((b) => b.status === 'Finished').length,
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BATCHES.filter((b) => {
      if (statusTab === 'progress' && b.status !== 'In progress') return false;
      if (statusTab === 'finished' && b.status !== 'Finished') return false;
      if (program !== 'All programs' && b.program !== program) return false;
      if (q && !`${b.name} ${b.program} ${b.mentor}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [statusTab, program, query]);

  const openBatch = BATCHES.find((b) => b.id === openBatchId) || null;
  const batchStudents = openBatch ? STUDENTS.filter((s) => s.batch === openBatch.name) : [];

  return (
    <div className="space-y-6">
      <p className="text-[14px] text-[#475569] -mt-1">
        Track progress, schedules and learners across every batch you teach.
      </p>

      <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:justify-between">
        <FilterTabs
          label="Batch status"
          active={statusTab}
          onChange={setStatusTab}
          tabs={[
            { id: 'all', label: 'All batches', count: counts.all },
            { id: 'progress', label: 'In progress', count: counts.progress },
            { id: 'finished', label: 'Finished', count: counts.finished },
          ]}
        />
        <div className="flex flex-col sm:flex-row gap-2.5">
          <select
            value={program}
            onChange={(e) => setProgram(e.target.value)}
            aria-label="Filter by program"
            className="h-10 rounded-full bg-white border border-[#e2e8f0] px-4 text-[13px] text-[#334155] outline-hidden focus:border-[#0066cc] cursor-pointer"
          >
            {PROGRAMS.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
          <SearchField
            value={query}
            onChange={setQuery}
            placeholder="Search batches or mentors"
            icon={Search}
            className="sm:w-[260px]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No batches match your filters" body="Try a different status, program or search term." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4">
          {filtered.map((b) => {
            const finished = b.status === 'Finished';
            return (
              <article
                key={b.id}
                className="rounded-2xl bg-white border border-[#eef2f7] shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-5 flex flex-col gap-4 hover:border-[#cfe0f5] transition"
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
                  <ProgressRing percent={b.progress} size={46} color={finished ? '#10b981' : '#0066cc'} />
                </div>

                <div className="grid grid-cols-2 gap-2 text-[12px]">
                  <div className="rounded-xl bg-[#f8fafc] px-3 py-2">
                    <span className="flex items-center gap-1.5 text-[#64748b]">
                      <CalendarDays className="w-3.5 h-3.5" /> Schedule
                    </span>
                    <span className="block mt-0.5 font-semibold text-[#0f172a]">{b.schedule}</span>
                  </div>
                  <div className="rounded-xl bg-[#f8fafc] px-3 py-2">
                    <span className="flex items-center gap-1.5 text-[#64748b]">
                      <Clock3 className="w-3.5 h-3.5" /> Next session
                    </span>
                    <span className="block mt-0.5 font-semibold text-[#0f172a] truncate">{b.nextSession}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <StatusPill status={b.status} />
                  <span className="text-[11.5px] text-[#64748b]">
                    {b.startDate} – {b.endDate}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#f1f5f9]">
                  <div className="flex items-center gap-2.5">
                    <AvatarStack
                      names={STUDENTS.filter((s) => s.batch === b.name)
                        .map((s) => s.name)
                        .concat(['Riya Shah', 'Tom Abraham', 'Lena George'])}
                    />
                    <span className="text-[12.5px] text-[#475569]">{b.students} students</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpenBatchId(b.id)}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#0066cc] hover:underline cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                    View batch
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Modal
        open={Boolean(openBatch)}
        onClose={() => setOpenBatchId(null)}
        title={openBatch ? `${openBatch.name} · ${openBatch.program}` : ''}
        subtitle={openBatch ? `${openBatch.startDate} – ${openBatch.endDate}` : ''}
        width="max-w-xl"
        footer={
          openBatch && (
            <>
              <SecondaryButton onClick={() => setOpenBatchId(null)}>Close</SecondaryButton>
              <PrimaryButton
                onClick={() => {
                  setOpenBatchId(null);
                  onNavigate('students', { batch: openBatch.name });
                }}
              >
                View all students
              </PrimaryButton>
            </>
          )
        }
      >
        {openBatch && (
          <div className="space-y-5">
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl bg-[#f0f6ff] px-3 py-3">
                <p className="text-[11px] text-[#475569]">Progress</p>
                <p className="text-xl font-semibold text-[#0066cc]">{openBatch.progress}%</p>
              </div>
              <div className="rounded-2xl bg-[#f8fafc] px-3 py-3">
                <p className="text-[11px] text-[#475569]">Students</p>
                <p className="text-xl font-semibold text-[#0f172a]">{openBatch.students}</p>
              </div>
              <div className="rounded-2xl bg-[#f8fafc] px-3 py-3">
                <p className="text-[11px] text-[#475569]">Status</p>
                <div className="mt-1">
                  <StatusPill status={openBatch.status} />
                </div>
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
              <div>
                <dt className="text-[11px] text-[#64748b]">Lead mentor</dt>
                <dd className="mt-1 flex items-center gap-2 font-semibold text-[#0f172a]">
                  <UserRound className="w-4 h-4 text-[#0066cc]" />
                  {openBatch.mentor}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-[#64748b]">Class days</dt>
                <dd className="mt-1 font-semibold text-[#0f172a]">{openBatch.schedule}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-[#64748b]">Next session</dt>
                <dd className="mt-1 font-semibold text-[#0f172a]">{openBatch.nextSession}</dd>
              </div>
            </dl>

            <div>
              <p className="text-[12px] font-semibold text-[#334155] mb-2">Sample learners</p>
              {batchStudents.length === 0 ? (
                <p className="text-xs text-[#64748b]">No sample learners listed for this batch.</p>
              ) : (
                <ul className="divide-y divide-[#f1f5f9] rounded-2xl border border-[#eef2f7]">
                  {batchStudents.map((s) => (
                    <li key={s.id} className="flex items-center gap-3 px-3.5 py-2.5">
                      <InitialsAvatar name={s.name} size="w-8 h-8" textSize="text-[10px]" />
                      <span className="flex-1 min-w-0 text-[13px] font-medium text-[#0f172a] truncate">{s.name}</span>
                      <span className="text-[12px] text-[#64748b]">{s.avgScore}% avg</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
