import React, { useMemo, useState } from 'react';
import { Search, Mail } from 'lucide-react';
import { students, batches } from './tutorMockData';
import { Card, PageHeading, FilterChips, Badge, InitialsAvatar, ProgressBar, EmptyState, inputClass } from './TutorUI';

const STATUS_TONE = { 'Top performer': 'completed', 'Needs attention': 'live', 'On track': 'upcoming' };
const STATUS_FILTERS = ['All', 'Top performer', 'On track', 'Needs attention'];

export default function TutorStudentsPage({ notify }) {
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

      <div className="flex flex-col lg:flex-row lg:items-center gap-3 mb-5">
        <div className="relative w-full lg:max-w-xs">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search students" className={`${inputClass} pl-10`} aria-label="Search students" />
        </div>
        <select value={batch} onChange={(e) => setBatch(e.target.value)} className={`${inputClass} lg:w-44 cursor-pointer`} aria-label="Filter by batch">
          <option>All batches</option>
          {batches.map((b) => (
            <option key={b.id}>{b.name}</option>
          ))}
        </select>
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
              <thead className="bg-[#f8fafc] text-[11.5px] uppercase tracking-wide text-[#64748b]">
                <tr>
                  <th className="px-5 py-3 font-semibold">Student</th>
                  <th className="px-5 py-3 font-semibold">Batch</th>
                  <th className="px-5 py-3 font-semibold w-[22%]">Assessment avg.</th>
                  <th className="px-5 py-3 font-semibold">Attendance</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold sr-only">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9]">
                {list.map((s) => (
                  <tr key={s.id} className="hover:bg-[#f9fbfe] transition">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <InitialsAvatar name={s.name} size="w-9 h-9" text="text-[12px]" />
                        <div>
                          <p className="text-[14px] font-medium text-[#0f172a]">{s.name}</p>
                          <p className="text-[11.5px] text-[#64748b]">Active {s.lastActive}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-[13px] text-[#334155]">
                      {s.batch}
                      <span className="block text-[11.5px] text-[#64748b]">{s.program}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="flex-1"><ProgressBar value={s.score} tone={s.score < 65 ? 'bg-[#ef4444]' : 'bg-[#0a66d8]'} /></div>
                        <span className="text-[12.5px] font-semibold text-[#0f172a] w-9 text-right">{s.score}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-[13px] text-[#334155]">{s.attendance}%</td>
                    <td className="px-5 py-3.5"><Badge tone={STATUS_TONE[s.status]}>{s.status}</Badge></td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => notify(`Message to ${s.name} drafted (demo)`)}
                        className="p-2 rounded-lg text-[#475569] hover:bg-[#eef4fb] hover:text-[#0a66d8] cursor-pointer"
                        aria-label={`Message ${s.name}`}
                      >
                        <Mail className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Cards (mobile) */}
            <ul className="md:hidden divide-y divide-[#f1f5f9]">
              {list.map((s) => (
                <li key={s.id} className="p-4">
                  <div className="flex items-center gap-3">
                    <InitialsAvatar name={s.name} size="w-10 h-10" />
                    <div className="flex-1 min-w-0">
                      <p className="text-[14.5px] font-medium text-[#0f172a] truncate">{s.name}</p>
                      <p className="text-[12px] text-[#64748b]">{s.batch} · {s.program}</p>
                    </div>
                    <Badge tone={STATUS_TONE[s.status]}>{s.status}</Badge>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3 text-[12px]">
                    <div>
                      <p className="text-[#64748b] mb-1">Assessment avg. <span className="font-semibold text-[#0f172a]">{s.score}%</span></p>
                      <ProgressBar value={s.score} tone={s.score < 65 ? 'bg-[#ef4444]' : 'bg-[#0a66d8]'} />
                    </div>
                    <p className="text-[#64748b]">Attendance <span className="font-semibold text-[#0f172a]">{s.attendance}%</span></p>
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
