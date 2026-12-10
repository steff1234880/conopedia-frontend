import React, { useState } from 'react';
import { Plus, FileText, ClipboardCheck, AlertCircle, PencilLine, CalendarDays } from 'lucide-react';
import { assignments } from './tutorMockData';
import { Card, PageHeading, PrimaryButton, FilterChips, Badge, ProgressBar, EmptyState } from './TutorUI';

const FILTERS = ['All', 'Active', 'Overdue', 'Draft', 'Closed'];
const TONE = { Active: 'upcoming', Overdue: 'live', Draft: 'neutral', Closed: 'completed' };

export default function TutorAssignmentsPage({ onCreateAssignment, notify }) {
  const [filter, setFilter] = useState('All');
  const list = assignments.filter((a) => filter === 'All' || a.status === filter);
  const toReview = assignments.reduce((n, a) => n + a.toReview, 0);

  return (
    <div>
      <PageHeading
        eyebrow="Workspace"
        title="Assignments"
        description="Create, track and review your batch assignments"
        actions={<PrimaryButton icon={Plus} onClick={onCreateAssignment}>New assignment</PrimaryButton>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {[
          { icon: FileText, cls: 'text-[#2f7de1]', value: assignments.length, label: 'Total assignments' },
          { icon: ClipboardCheck, cls: 'text-[#f97316]', value: toReview, label: 'Submissions to review' },
          { icon: AlertCircle, cls: 'text-[#dc2626]', value: assignments.filter((a) => a.status === 'Overdue').length, label: 'Overdue' },
          { icon: PencilLine, cls: 'text-[#64748b]', value: assignments.filter((a) => a.status === 'Draft').length, label: 'Drafts' },
        ].map((t) => (
          <Card key={t.label} className="p-4">
            <div className="flex items-center gap-2">
              <t.icon className={`w-5 h-5 ${t.cls}`} />
              <span className="text-[24px] font-semibold text-[#0f172a] leading-none">{t.value}</span>
            </div>
            <p className="mt-2 text-[12px] text-[#475569]">{t.label}</p>
          </Card>
        ))}
      </div>

      <div className="mb-5">
        <FilterChips options={FILTERS} value={filter} onChange={setFilter} />
      </div>

      {list.length === 0 ? (
        <Card><EmptyState title="No assignments" body="Nothing matches this filter yet." /></Card>
      ) : (
        <div className="space-y-3">
          {list.map((a) => {
            const pct = Math.round((a.submitted / a.total) * 100);
            return (
              <Card key={a.id} className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center gap-4 hover:border-[#cfe0f6] transition">
                <div className="flex items-start gap-3.5 flex-1 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-[#fff4eb] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5 text-[#f97316]" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-[15px] font-medium text-[#0f172a]">{a.title}</p>
                      <Badge tone={TONE[a.status]}>{a.status}</Badge>
                    </div>
                    <p className="mt-1 text-[12.5px] text-[#64748b] flex items-center gap-1.5 flex-wrap">
                      <span className="text-[#0a66d8] font-medium">{a.batch}</span> · {a.type} ·
                      <CalendarDays className="w-3.5 h-3.5" /> Due {a.due}
                    </p>
                  </div>
                </div>
                <div className="md:w-56">
                  <div className="flex justify-between text-[12px] mb-1.5">
                    <span className="text-[#64748b]">Submitted</span>
                    <span className="font-semibold text-[#0f172a]">{a.submitted}/{a.total}</span>
                  </div>
                  <ProgressBar value={pct} tone={a.status === 'Overdue' ? 'bg-[#ef4444]' : 'bg-[#0a66d8]'} />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    notify(a.status === 'Draft' ? `Editing “${a.title}” (demo)` : a.toReview ? `Opening ${a.toReview} submissions for review (demo)` : `All submissions reviewed for “${a.title}”`)
                  }
                  className={`h-10 px-4 rounded-xl text-[13.5px] font-medium shrink-0 transition cursor-pointer ${
                    a.toReview
                      ? 'bg-[#0a66d8] text-white hover:bg-[#0858bd]'
                      : 'bg-white border border-[#cfe0f6] text-[#0a66d8] hover:bg-[#f2f7fe]'
                  }`}
                >
                  {a.status === 'Draft' ? 'Edit draft' : a.toReview ? `Review (${a.toReview})` : 'View'}
                </button>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
