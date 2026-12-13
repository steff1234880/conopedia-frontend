import React, { useState } from 'react';
import { Plus, FileText, ClipboardCheck, AlertCircle, PencilLine, CalendarDays } from 'lucide-react';
import { assignments } from './tutorMockData';
import { Card, PageHeading, PrimaryButton, FilterChips, Badge, ProgressBar, EmptyState, StatCard } from './TutorUI';

const FILTERS = ['All', 'Active', 'Overdue', 'Draft', 'Closed'];
const TONE = { Active: 'upcoming', Overdue: 'live', Draft: 'neutral', Closed: 'completed' };

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const isoToDue = (iso) => {
  const [y, m, d] = iso.split('-');
  return `${d} ${MONTHS[Number(m) - 1]} ${y}`;
};
const dueToIso = (due) => {
  const [d, m, y] = due.split(' ');
  return `${y}-${String(MONTHS.indexOf(m) + 1).padStart(2, '0')}-${d}`;
};

export default function TutorAssignmentsPage({ onCreateAssignment, onEditDraft, onReview }) {
  const [filter, setFilter] = useState('All');
  // Local copy so publishing a draft or reviewing submissions updates this list (UI only).
  const [items, setItems] = useState(assignments);
  const list = items.filter((a) => filter === 'All' || a.status === filter);
  const toReview = items.reduce((n, a) => n + a.toReview, 0);
  const patch = (id, p) => setItems((l) => l.map((a) => (a.id === id ? { ...a, ...p } : a)));

  const open = (a) => {
    if (a.status === 'Draft') {
      onEditDraft({ ...a, description: '', dueIso: dueToIso(a.due) }, a.batch, {
        keepOnMove: true,
        save: (payload, status) =>
          patch(a.id, {
            title: payload.title || a.title,
            status: status === 'Draft' ? 'Draft' : 'Active',
            due: payload.due ? isoToDue(payload.due) : a.due,
            ...(payload.batchName ? { batch: payload.batchName } : {}),
          }),
        remove: () => {},
      });
    } else {
      onReview(a, { sync: (summary) => patch(a.id, { toReview: summary.awaiting }) });
    }
  };

  return (
    <div>
      <PageHeading
        eyebrow="Workspace"
        title="Assignments"
        description="Create, track and review your batch assignments"
        actions={<PrimaryButton icon={Plus} onClick={onCreateAssignment}>New assignment</PrimaryButton>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-4">
        <StatCard icon={FileText} iconClass="text-[#2f7de1]" value={items.length} label="Total assignments" />
        <StatCard icon={ClipboardCheck} iconClass="text-[#f97316]" value={toReview} label="Submissions to review" />
        <StatCard icon={AlertCircle} iconClass="text-[#dc2626]" value={items.filter((a) => a.status === 'Overdue').length} label="Overdue" />
        <StatCard icon={PencilLine} iconClass="text-[#64748b]" value={items.filter((a) => a.status === 'Draft').length} label="Drafts" />
      </div>

      <div className="mb-3">
        <FilterChips options={FILTERS} value={filter} onChange={setFilter} />
      </div>

      {list.length === 0 ? (
        <Card><EmptyState title="No assignments" body="Nothing matches this filter yet." /></Card>
      ) : (
        <Card className="divide-y divide-[#f1f5f9] overflow-hidden">
          {list.map((a) => {
            const pct = Math.round((a.submitted / a.total) * 100);
            return (
              <div key={a.id} className="px-3.5 py-2.5 flex flex-col md:flex-row md:items-center gap-2.5 md:gap-4 hover:bg-[#f9fbfe] transition">
                <div className="flex items-center gap-2.5 flex-1 min-w-0">
                  <span className="w-8 h-8 rounded-lg bg-[#fff4eb] flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4 text-[#f97316]" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <p className="text-[13px] font-medium text-[#0f172a] leading-tight">{a.title}</p>
                      <Badge tone={TONE[a.status]}>{a.status}</Badge>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#64748b] flex items-center gap-1 flex-wrap">
                      <span className="text-[#0a66d8] font-medium">{a.batch}</span> · {a.type} ·
                      <CalendarDays className="w-3 h-3" /> Due {a.due}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 md:contents">
                  <div className="flex-1 md:flex-none md:w-44">
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-[#64748b]">Submitted</span>
                      <span className="font-semibold text-[#0f172a]">{a.submitted}/{a.total}</span>
                    </div>
                    <ProgressBar value={pct} tone={a.status === 'Overdue' ? 'bg-[#ef4444]' : 'bg-[#0a66d8]'} />
                  </div>
                  <button
                    type="button"
                    onClick={() => open(a)}
                    className={`h-8 w-24 rounded-lg text-[12px] font-medium shrink-0 transition cursor-pointer ${
                      a.toReview
                        ? 'bg-[#0a66d8] text-white hover:bg-[#0858bd]'
                        : 'bg-white border border-[#cfe0f6] text-[#0a66d8] hover:bg-[#f2f7fe]'
                    }`}
                  >
                    {a.status === 'Draft' ? 'Edit draft' : a.toReview ? `Review (${a.toReview})` : 'View'}
                  </button>
                </div>
              </div>
            );
          })}
        </Card>
      )}
    </div>
  );
}
