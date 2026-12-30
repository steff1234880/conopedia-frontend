import React, { useMemo, useState } from 'react';
import { Search, Mail, ChevronRight } from 'lucide-react';
import { STUDENTS, BATCHES, LEARNING_OVERVIEW } from '../tutorMockData';
import {
  FilterTabs,
  SearchField,
  StatusPill,
  InitialsAvatar,
  Modal,
  PrimaryButton,
  SecondaryButton,
  EmptyState,
} from '../TutorUi';

function MiniBar({ value, tone = 'bg-[#0066cc]' }) {
  return (
    <div className="flex items-center gap-2 min-w-[110px]">
      <div className="flex-1 h-1.5 rounded-full bg-[#eef2f7] overflow-hidden">
        <div className={`h-full rounded-full ${tone}`} style={{ width: `${value}%` }} />
      </div>
      <span className="text-[12px] font-semibold text-[#0f172a] w-9 text-right">{value}%</span>
    </div>
  );
}

export default function TutorStudentsPage({ initialQuery = '', initialBatch = 'All batches', onToast }) {
  const [query, setQuery] = useState(initialQuery);
  const [batch, setBatch] = useState(initialBatch);
  const [statusTab, setStatusTab] = useState('all');
  const [openId, setOpenId] = useState(null);

  const batchOptions = ['All batches', ...BATCHES.map((b) => b.name)];

  const tabCount = (status) => STUDENTS.filter((s) => s.status === status).length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STUDENTS.filter((s) => {
      if (batch !== 'All batches' && s.batch !== batch) return false;
      if (statusTab === 'track' && s.status !== 'On track') return false;
      if (statusTab === 'attention' && s.status !== 'Needs attention') return false;
      if (statusTab === 'completed' && s.status !== 'Completed') return false;
      if (q && !`${s.name} ${s.email} ${s.batch} ${s.program}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, batch, statusTab]);

  const openStudent = STUDENTS.find((s) => s.id === openId) || null;
  const { students } = LEARNING_OVERVIEW;

  return (
    <div className="space-y-6">
      <p className="text-[14px] text-[#475569] -mt-1">
        Follow each learner&apos;s progress, scores and attendance across your batches.
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Total students', value: students.total, tone: 'bg-[#f0f6ff] border-[#dbe9fb] text-[#0066cc]' },
          { label: 'In progress', value: students.inProgress, tone: 'bg-white border-[#e6ebf2] text-[#0f172a]' },
          { label: 'Finished', value: students.finished, tone: 'bg-white border-[#e6ebf2] text-[#0f172a]' },
          { label: 'Need attention', value: tabCount('Needs attention'), tone: 'bg-[#fff7f7] border-[#fde2e2] text-[#dc2626]' },
        ].map((t) => (
          <div key={t.label} className={`rounded-2xl border px-4 py-3.5 ${t.tone}`}>
            <p className="text-[24px] font-semibold leading-none">{t.value}</p>
            <p className="mt-2 text-[11.5px] text-[#475569]">{t.label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:justify-between">
        <FilterTabs
          label="Student status"
          active={statusTab}
          onChange={setStatusTab}
          tabs={[
            { id: 'all', label: 'All', count: STUDENTS.length },
            { id: 'track', label: 'On track', count: tabCount('On track') },
            { id: 'attention', label: 'Needs attention', count: tabCount('Needs attention') },
            { id: 'completed', label: 'Completed', count: tabCount('Completed') },
          ]}
        />
        <div className="flex flex-col sm:flex-row gap-2.5">
          <select
            value={batch}
            onChange={(e) => setBatch(e.target.value)}
            aria-label="Filter by batch"
            className="h-10 rounded-full bg-white border border-[#e2e8f0] px-4 text-[13px] text-[#334155] outline-hidden focus:border-[#0066cc] cursor-pointer"
          >
            {batchOptions.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
          <SearchField
            value={query}
            onChange={setQuery}
            placeholder="Search by name or email"
            icon={Search}
            className="sm:w-[260px]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No students match your filters" body="Clear the search or choose another batch." />
      ) : (
        <>
          {/* Table (md and above) */}
          <div className="hidden md:block rounded-2xl bg-white border border-[#eef2f7] shadow-[0_2px_10px_rgba(15,23,42,0.03)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-[13px]">
                <thead className="bg-[#f8fafc]">
                  <tr className="text-left text-[11px] uppercase tracking-[0.04em] text-[#64748b]">
                    <th className="py-3 pl-5 pr-3 font-semibold">Student</th>
                    <th className="py-3 px-3 font-semibold">Batch</th>
                    <th className="py-3 px-3 font-semibold">Progress</th>
                    <th className="py-3 px-3 font-semibold">Avg. score</th>
                    <th className="py-3 px-3 font-semibold">Status</th>
                    <th className="py-3 px-3 font-semibold">Last active</th>
                    <th className="py-3 pr-5 pl-3" aria-label="Actions" />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s) => (
                    <tr
                      key={s.id}
                      className="border-t border-[#f1f5f9] hover:bg-[#fafcff] cursor-pointer"
                      onClick={() => setOpenId(s.id)}
                    >
                      <td className="py-3 pl-5 pr-3">
                        <div className="flex items-center gap-3">
                          <InitialsAvatar name={s.name} />
                          <div className="min-w-0">
                            <p className="font-semibold text-[#0f172a]">{s.name}</p>
                            <p className="text-[11.5px] text-[#64748b]">{s.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-[#334155]">
                        {s.batch}
                        <span className="block text-[11px] text-[#94a3b8]">{s.program}</span>
                      </td>
                      <td className="py-3 px-3">
                        <MiniBar value={s.progress} />
                      </td>
                      <td className="py-3 px-3 font-semibold text-[#0f172a]">{s.avgScore}%</td>
                      <td className="py-3 px-3">
                        <StatusPill status={s.status} />
                      </td>
                      <td className="py-3 px-3 text-[#64748b]">{s.lastActive}</td>
                      <td className="py-3 pr-5 pl-3 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenId(s.id);
                          }}
                          className="text-[13px] font-medium text-[#0066cc] hover:underline cursor-pointer"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-5 py-3 border-t border-[#f1f5f9] text-[12px] text-[#64748b]">
              Showing {filtered.length} sample learners of {students.total}
            </div>
          </div>

          {/* Cards (mobile) */}
          <ul className="md:hidden space-y-3">
            {filtered.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(s.id)}
                  className="w-full text-left rounded-2xl bg-white border border-[#eef2f7] shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <InitialsAvatar name={s.name} size="w-10 h-10" />
                    <div className="flex-1 min-w-0">
                      <p className="text-[14px] font-semibold text-[#0f172a] truncate">{s.name}</p>
                      <p className="text-[11.5px] text-[#64748b]">
                        {s.program} · {s.batch}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#94a3b8]" />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <StatusPill status={s.status} />
                    <span className="text-[12px] text-[#475569]">
                      Avg. <strong className="text-[#0f172a]">{s.avgScore}%</strong>
                    </span>
                  </div>
                  <div className="mt-3">
                    <MiniBar value={s.progress} />
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      <Modal
        open={Boolean(openStudent)}
        onClose={() => setOpenId(null)}
        title={openStudent?.name || ''}
        subtitle={openStudent ? `${openStudent.program} · ${openStudent.batch}` : ''}
        footer={
          openStudent && (
            <>
              <SecondaryButton onClick={() => setOpenId(null)}>Close</SecondaryButton>
              <PrimaryButton
                onClick={() => {
                  onToast(`Reminder queued for ${openStudent.name} (preview only — nothing was sent).`);
                  setOpenId(null);
                }}
              >
                <Mail className="w-4 h-4" />
                Send reminder
              </PrimaryButton>
            </>
          )
        }
      >
        {openStudent && (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <InitialsAvatar name={openStudent.name} size="w-12 h-12" textSize="text-sm" />
              <div>
                <p className="text-[13px] text-[#334155]">{openStudent.email}</p>
                <div className="mt-1">
                  <StatusPill status={openStudent.status} />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: 'Progress', value: `${openStudent.progress}%` },
                { label: 'Avg. score', value: `${openStudent.avgScore}%` },
                { label: 'Attendance', value: `${openStudent.attendance}%` },
              ].map((m) => (
                <div key={m.label} className="rounded-2xl bg-[#f8fafc] px-3 py-3">
                  <p className="text-[11px] text-[#64748b]">{m.label}</p>
                  <p className="text-lg font-semibold text-[#0f172a]">{m.value}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-[12px] text-[#475569] mb-1.5">Course progress</p>
                <MiniBar value={openStudent.progress} />
              </div>
              <div>
                <p className="text-[12px] text-[#475569] mb-1.5">Attendance</p>
                <MiniBar
                  value={openStudent.attendance}
                  tone={openStudent.attendance >= 85 ? 'bg-[#10b981]' : 'bg-[#f59e0b]'}
                />
              </div>
            </div>
            <p className="text-[12px] text-[#64748b]">Last active {openStudent.lastActive}.</p>
          </div>
        )}
      </Modal>
    </div>
  );
}
