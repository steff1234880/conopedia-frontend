import React, { useState } from 'react';
import { GraduationCap, CircleCheck, CalendarCheck2, ChevronDown, Check } from 'lucide-react';
import { batches, getBatchDetail } from './tutorMockData';
import { AvatarStack } from './TutorUI';

/* Batch identity + summary shown in the Tutor header on the Batches page (and as a card on small screens). */

function BatchSwitcher({ batch, onSelect }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="group inline-flex items-center gap-1 rounded-md -mx-1 px-1 py-1 -my-1 hover:bg-[#f3f7fc] cursor-pointer"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${batch.name}, switch batch`}
      >
        <span className="text-[17px] font-semibold text-[#0f172a] leading-tight">{batch.name}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-[#64748b] group-hover:text-[#0a66d8] transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <ul role="listbox" className="absolute left-0 top-full mt-1.5 z-50 w-60 bg-white rounded-xl border border-[#e2e8f0] shadow-xl p-1">
            {batches.map((b) => (
              <li key={b.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={b.id === batch.id}
                  onClick={() => {
                    setOpen(false);
                    onSelect(b.id);
                  }}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-left cursor-pointer ${
                    b.id === batch.id ? 'bg-[#e8f1fd]' : 'hover:bg-[#f3f7fc]'
                  }`}
                >
                  <span className="flex-1 min-w-0">
                    <span className="block text-[12.5px] font-medium text-[#0f172a]">{b.name}</span>
                    <span className="block text-[10.5px] text-[#64748b]">{b.program} · {b.status}</span>
                  </span>
                  <span className="text-[11px] font-semibold text-[#475569]">{b.progress}%</span>
                  {b.id === batch.id && <Check className="w-3.5 h-3.5 text-[#0a66d8]" />}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function StatusPill({ batch }) {
  const active = batch.status !== 'Completed';
  return (
    <span
      className={`inline-flex items-center gap-1 h-5 px-2 rounded-full text-[10px] font-medium ${
        active ? 'bg-[#e9f7ef] text-[#15803d]' : 'bg-[#f1f5f9] text-[#475569]'
      }`}
    >
      <CircleCheck className="w-3 h-3" />
      {active ? 'Active' : 'Completed'}
    </span>
  );
}

function Identity({ batch, onSelectBatch }) {
  return (
    <div className="flex items-center gap-2.5 min-w-0">
      <span className="w-9 h-9 rounded-lg bg-[#eaf3ff] flex items-center justify-center shrink-0">
        <GraduationCap className="w-5 h-5 text-[#2f7de1]" />
      </span>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <BatchSwitcher batch={batch} onSelect={onSelectBatch} />
          <StatusPill batch={batch} />
        </div>
        <p className="text-[12px] font-medium text-[#0a66d8] leading-tight">{batch.program} preparation</p>
      </div>
    </div>
  );
}

function Meta({ batch, detail }) {
  const names = detail.roster.map((s) => s.name);
  return (
    <>
      <span className="inline-flex items-center gap-1.5 text-[11px] text-[#475569] whitespace-nowrap">
        <CalendarCheck2 className="w-3.5 h-3.5 text-[#7c3aed]" />
        {detail.term}
      </span>
      <AvatarStack names={names.length ? names : ['A B', 'C D', 'E F']} extra={`${batch.students} students`} />
      <div className="w-32 shrink-0">
        <p className="text-[11px] font-medium text-[#0a66d8] mb-1">{batch.progress}% progress</p>
        <div className="h-1 rounded-full bg-[#e6eef9] overflow-hidden">
          <div className="h-full rounded-full bg-[#0a66d8]" style={{ width: `${batch.progress}%` }} />
        </div>
      </div>
    </>
  );
}

/** Desktop header bar content (rendered inside TutorLayout's header). */
export function BatchHeaderBar({ batch, onSelectBatch }) {
  const detail = getBatchDetail(batch);
  return (
    <div className="flex items-center gap-6 xl:gap-8 min-w-0">
      <Identity batch={batch} onSelectBatch={onSelectBatch} />
      <div className="flex items-center gap-6 xl:gap-8 min-w-0">
        <Meta batch={batch} detail={detail} />
      </div>
    </div>
  );
}

/** Compact card version for tablet / mobile, where the header has no room. */
export function BatchHeaderCard({ batch, onSelectBatch }) {
  const detail = getBatchDetail(batch);
  return (
    <div className="lg:hidden bg-white rounded-xl border border-[#e8eef6] px-3.5 py-3 mb-3">
      <Identity batch={batch} onSelectBatch={onSelectBatch} />
      <div className="mt-2.5 pt-2.5 border-t border-[#f1f5f9] flex flex-wrap items-center gap-x-5 gap-y-2.5">
        <Meta batch={batch} detail={detail} />
      </div>
    </div>
  );
}
