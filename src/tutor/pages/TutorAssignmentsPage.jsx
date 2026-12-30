import React, { useMemo, useState } from 'react';
import { Search, Plus, FileText, CalendarDays, Users } from 'lucide-react';
import { FilterTabs, SearchField, StatusPill, PrimaryButton, EmptyState } from '../TutorUi';

export default function TutorAssignmentsPage({ assignments, initialTab = 'all', onCreateAssignment, onToast }) {
  const [tab, setTab] = useState(initialTab);
  const [query, setQuery] = useState('');

  const count = (fn) => assignments.filter(fn).length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return assignments.filter((a) => {
      if (tab === 'review' && a.toReview === 0) return false;
      if (tab === 'active' && a.status !== 'Active') return false;
      if (tab === 'overdue' && a.status !== 'Overdue') return false;
      if (tab === 'completed' && a.status !== 'Completed') return false;
      if (q && !`${a.title} ${a.batch} ${a.type}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [assignments, tab, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 -mt-1">
        <p className="text-[14px] text-[#475569]">Create, track and review assignments for your batches.</p>
        <PrimaryButton onClick={onCreateAssignment} className="self-start sm:self-auto">
          <Plus className="w-4 h-4" />
          New assignment
        </PrimaryButton>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:justify-between">
        <FilterTabs
          label="Assignment status"
          active={tab}
          onChange={setTab}
          tabs={[
            { id: 'all', label: 'All', count: assignments.length },
            { id: 'review', label: 'To review', count: count((a) => a.toReview > 0) },
            { id: 'active', label: 'Active', count: count((a) => a.status === 'Active') },
            { id: 'overdue', label: 'Overdue', count: count((a) => a.status === 'Overdue') },
            { id: 'completed', label: 'Completed', count: count((a) => a.status === 'Completed') },
          ]}
        />
        <SearchField
          value={query}
          onChange={setQuery}
          placeholder="Search assignments"
          icon={Search}
          className="lg:w-[260px]"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No assignments here" body="Try another filter, or create a new assignment." />
      ) : (
        <ul className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((a) => {
            const pct = Math.round((a.submitted / a.total) * 100);
            return (
              <li
                key={a.id}
                className="rounded-2xl bg-white border border-[#eef2f7] shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-5 flex flex-col gap-4"
              >
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#fff7ed] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5 text-[#f97316]" strokeWidth={1.7} />
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[15px] font-medium text-[#0f172a]">{a.title}</h3>
                    <p className="mt-0.5 text-[12px] text-[#64748b]">
                      <span className="text-[#0066cc]">{a.batch}</span> · {a.type}
                    </p>
                  </div>
                  <StatusPill status={a.status} />
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12px] text-[#475569]">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="w-3.5 h-3.5" /> Due {a.dueDate}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" /> {a.submitted}/{a.total} submitted
                  </span>
                </div>

                <div className="h-1.5 rounded-full bg-[#eef2f7] overflow-hidden" aria-hidden="true">
                  <div
                    className={`h-full rounded-full ${a.status === 'Overdue' ? 'bg-[#f97316]' : 'bg-[#0066cc]'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className={`text-[12px] ${a.toReview ? 'text-[#c2410c] font-semibold' : 'text-[#64748b]'}`}>
                    {a.toReview ? `${a.toReview} waiting for review` : 'Nothing to review'}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onToast(
                        a.toReview
                          ? `Opening ${a.toReview} submissions for “${a.title}” — preview only.`
                          : `“${a.title}” summary — preview only.`
                      )
                    }
                    className={`h-9 px-4 rounded-full text-[13px] font-medium transition cursor-pointer ${
                      a.toReview
                        ? 'bg-[#0066cc] hover:bg-[#0058b3] text-white'
                        : 'border border-[#cfe0f5] text-[#0066cc] hover:bg-[#f5f9ff]'
                    }`}
                  >
                    {a.toReview ? 'Review' : 'View'}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
