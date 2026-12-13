import React, { useMemo, useState } from 'react';
import { Search, Mail } from 'lucide-react';
import { students, batches } from './tutorMockData';
import { Card, PageHeading, FilterChips, Badge, InitialsAvatar, ProgressBar, EmptyState, inputClass } from './TutorUI';

const STATUS_TONE = { 'Top performer': 'completed', 'Needs attention': 'live', 'On track': 'upcoming' };
const STATUS_FILTERS = ['All', 'Top performer', 'On track', 'Needs attention'];

export default function TutorStudentsPage({ notify, onOpenStudent }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [batch, setBatch] = useState('All batches');

  const list = useMemo(
    () =>
      students.filter(
        (s) =>
          (status === 'All' || s.status === status) &&
          (batch === 'All batches' || s.batch === batch) &&
          s.name.toLowerCase().includes(query.trim().toLowerCase())
      ),
    [query, status, batch]
  );

  return (
    <div>
      <PageHeading eyebrow="Workspace" title="Students" description={`${students.length} students across ${batches.length} batches`} />

      <div className="flex flex-col lg:flex-row lg:items-center gap-2 mb-3">
        <div className="flex gap-2">
          <div className="relative flex-1 lg:w-60 lg:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#94a3b8]" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search students" className={`${inputClass} pl-8.5`} aria-label="Search students" />
          </div>
          <select value={batch} onChange={(e) => setBatch(e.target.value)} className={`${inputClass.replace('w-full ', '')} w-32 sm:w-36 shrink-0 cursor-pointer`} aria-label="Filter by batch">
            <option>All batches</option>
            {batches.map((b) => (
              <option key={b.id}>{b.name}</option>
            ))}
          </select>
        </div>
        <div className="lg:ml-auto min-w-0">
          <FilterChips options={STATUS_FILTERS} value={status} onChange={setStatus} />
        </div>
      </div>

      <Card className="overflow-hidden">
        {list.length === 0 ? (
          <EmptyState title="No students found" body="Adjust your search or filters." />
        ) : (
          <>
            {/* Table (md+) */}
            <table className="hidden md:table w-full text-left">
              <thead className="bg-[#f8fafc] text-[10.5px] uppercase tracking-wide text-[#64748b]">
                <tr>
                  <th className="px-4 py-2 font-semibold">Student</th>
                  <th className="px-4 py-2 font-semibold">Batch</th>
                  <th className="px-4 py-2 font-semibold w-[22%]">Assessment avg.</th>
                  <th className="px-4 py-2 font-semibold">Attendance</th>
                  <th className="px-4 py-2 font-semibold">Status</th>
                  <th className="px-4 py-2 font-semibold sr-only">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9]">
                {list.map((s) => (
                  <tr key={s.id} className="hover:bg-[#f9fbfe] transition">
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-2.5">
                        <InitialsAvatar name={s.name} size="w-7 h-7" text="text-[10px]" />
                        <div>
                          <button
                            type="button"
                            onClick={() => onOpenStudent?.(s)}
                            className="relative after:absolute after:-inset-x-1 after:-inset-y-2 block text-[13px] font-medium text-[#0f172a] leading-tight hover:text-[#0a66d8] hover:underline underline-offset-4 cursor-pointer text-left"
                          >
                            {s.name}
                          </button>
                          <p className="text-[10.5px] text-[#64748b]">Active {s.lastActive}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-2 text-[12.5px] text-[#334155] leading-tight">
                      {s.batch}
                      <span className="block text-[10.5px] text-[#64748b]">{s.program}</span>
                    </td>
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-2">
                        <div className="flex-1"><ProgressBar value={s.score} tone={s.score < 65 ? 'bg-[#ef4444]' : 'bg-[#0a66d8]'} /></div>
                        <span className="text-[12px] font-semibold text-[#0f172a] w-8 text-right">{s.score}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-2 text-[12.5px] text-[#334155]">{s.attendance}%</td>
                    <td className="px-4 py-2"><Badge tone={STATUS_TONE[s.status]}>{s.status}</Badge></td>
                    <td className="px-4 py-2 text-right">
                      <button
                        type="button"
                        onClick={() => notify(`Message to ${s.name} drafted (demo)`)}
                        className="p-1.5 rounded-md text-[#475569] hover:bg-[#eef4fb] hover:text-[#0a66d8] cursor-pointer"
                        aria-label={`Message ${s.name}`}
                      >
                        <Mail className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Compact rows (mobile) */}
            <ul className="md:hidden divide-y divide-[#f1f5f9]">
              {list.map((s) => (
                <li key={s.id} className="px-3 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <InitialsAvatar name={s.name} size="w-8 h-8" />
                    <div className="flex-1 min-w-0">
                      <button
                        type="button"
                        onClick={() => onOpenStudent?.(s)}
                        className="block max-w-full text-[13px] font-medium text-[#0f172a] truncate leading-tight hover:text-[#0a66d8] cursor-pointer text-left"
                      >
                        {s.name}
                      </button>
                      <p className="text-[11px] text-[#64748b]">{s.batch} · {s.program} · Att. {s.attendance}%</p>
                    </div>
                    <Badge tone={STATUS_TONE[s.status]}>{s.status}</Badge>
                  </div>
                  <div className="mt-1.5 pl-10.5 flex items-center gap-2">
                    <div className="flex-1"><ProgressBar value={s.score} tone={s.score < 65 ? 'bg-[#ef4444]' : 'bg-[#0a66d8]'} /></div>
                    <span className="text-[11px] font-semibold text-[#0f172a] w-8 text-right">{s.score}%</span>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </Card>
    </div>
  );
}
