import React, { useState } from 'react';
import {
  BookOpen, ClipboardList, Clock3, Download, Filter, Headphones, Play, Video,
} from 'lucide-react';
import StudentPageShell, { Breadcrumb, CONTAINER, useNotice } from './StudentPageShell';

const CHAPTERS = [
  { id: '01', title: 'Fundamentals', time: '2h 45m', status: 'Completed' },
  { id: '02', title: 'Patient safety', time: '3h 10m' },
  { id: '03', title: 'Cardiovascular care', time: '4h 20m', status: 'In Progress' },
  { id: '04', title: 'Respiratory disorders & ventilation', time: '3h 45m' },
  { id: '05', title: 'Neurological assessment & stroke care', time: '2h 50m' },
];

const CONTENT = [
  [ClipboardList, 4, 'assessments', 'bg-[#eaf7ff] text-[#0369a1]'],
  [Video, 8, 'video lessons', 'bg-[#f5eaff] text-[#9333ea]'],
  [Headphones, 1, 'audio lesson', 'bg-[#fff1e8] text-[#e5482d]'],
  [BookOpen, 5, 'reading lessons', 'bg-[#e8f6ff] text-[#0058be]'],
];

const STATUS_STYLE = {
  Completed: 'bg-[#ecfdf5] text-[#059669]',
  'In Progress': 'bg-[#eff6ff] text-[#0062cc]',
};

const FILTERS = ['All', 'Completed', 'In Progress', 'Not started'];
// Compact type scale, same as Enroll and Checkout: 24 title, 18 section, 14 card heading,
// 12 supporting, 10 label.
const SECTION_TITLE = 'text-[17px] leading-6 md:text-[18px] font-bold tracking-[-0.01em]';
const WORD_GAP = '[word-spacing:1.25px] [&_button]:[word-spacing:1.25px]';
const CARD = 'bg-white rounded-2xl border border-[#e1eaf5] shadow-[0_1px_3px_rgba(11,28,48,0.04)]';

function BookTile({ highlighted = false, className = 'w-9 h-9' }) {
  return (
    <span className={`${className} rounded-xl border flex items-center justify-center shrink-0 ${highlighted ? 'bg-[#eff6ff] border-[#cfe3ff] text-[#0062cc]' : 'bg-[#f8fafc] border-[#e8eef5] text-[#334155]'}`}>
      <BookOpen className="w-4 h-4" />
    </span>
  );
}

export default function MedicalSurgicalPage({ nav, onViewProgress, onOpenLesson }) {
  const [openIds, setOpenIds] = useState([]);
  const [filter, setFilter] = useState('All');
  const [notice, showNotice] = useNotice();

  const visible = CHAPTERS.filter((c) => filter === 'All' || (c.status || 'Not started') === filter);
  const allOpen = visible.length > 0 && visible.every((c) => openIds.includes(c.id));
  const toggle = (id) =>
    setOpenIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  const resources = [
    { title: 'Med-Surg Study Guide', meta: 'PDF · 2.4 MB', icon: Download, action: 'Download' },
    { title: 'Cardiovascular case review', meta: 'Video · 12 min', icon: Play, action: 'Play' },
    { title: 'Pharmacology practice set', meta: 'Quiz · 10 questions', onClick: nav.onNavigatePractice },
    { title: 'Electrolyte Cheat Sheet', meta: 'Quick Reference · 1.1 MB', icon: Download, action: 'Download' },
  ];

  return (
    <StudentPageShell activeNav="Learn" nav={nav} notice={notice}>
      <main className={`${CONTAINER} ${WORD_GAP} pt-3`}>
        <Breadcrumb
          items={[
            { label: 'Courses', onClick: nav.onNavigateCourses },
            { label: 'NCLEX-RN Core', onClick: nav.onNavigateCourses },
            { label: 'Advanced Med-Surgical Nursing' },
          ]}
        />
        <h1 className="mt-2 text-[22px] leading-7 md:text-[24px] md:leading-8 font-bold tracking-[-0.02em] text-balance">
          Advanced <span className="whitespace-nowrap">Med-Surgical</span> Nursing
        </h1>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12px] leading-4 text-[#64748b]">
          <span className="px-2.5 py-0.5 rounded-full border border-[#cfe3ff] bg-[#eff6ff] text-[#0062cc] text-[11px] font-semibold">NCLEX-RN Prep</span>
          <span className="flex items-center gap-1.5"><Clock3 className="w-3.5 h-3.5" /> 60 Hours of Guided Content</span>
          <span className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" /> 24 Chapters</span>
        </div>

        <div className="mt-4 grid lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)] gap-5 items-start">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className={`flex items-center gap-2 ${SECTION_TITLE}`}>
                Course content
                <span className="px-2.5 py-0.5 rounded-full bg-[#f1f5fb] text-[11px] leading-4 font-medium tracking-normal whitespace-nowrap text-[#475569]">24 chapters</span>
              </h2>
              <div className="flex gap-2 text-[12px] font-medium">
                <button type="button" onClick={onViewProgress} className="h-7 px-3 rounded-lg bg-[#eff6ff] text-[#0062cc] font-semibold hover:bg-[#dbeafe] cursor-pointer">View progress</button>
                <button
                  type="button"
                  onClick={() => setOpenIds(allOpen ? [] : visible.map((c) => c.id))}
                  className="h-7 px-3 rounded-lg bg-white border border-[#e1eaf5] hover:bg-[#f8fafc] cursor-pointer"
                >
                  {allOpen ? 'Collapse all' : 'Expand all'}
                </button>
                <span className="relative inline-flex items-center gap-1.5 h-7 px-3 rounded-lg bg-white border border-[#e1eaf5] hover:bg-[#f8fafc] focus-within:ring-2 focus-within:ring-[#0058be]">
                  <Filter className="w-3.5 h-3.5" /> {filter === 'All' ? 'Filter' : filter}
                  <select
                    aria-label="Filter chapters by status"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="absolute inset-0 w-full opacity-0 cursor-pointer"
                  >
                    {FILTERS.map((f) => <option key={f}>{f}</option>)}
                  </select>
                </span>
              </div>
            </div>

            <ol className="mt-3 space-y-2.5">
              {visible.map((chapter) => {
                const isOpen = openIds.includes(chapter.id);
                const isDone = chapter.status === 'Completed';
                return (
                  <li key={chapter.id} className={`${CARD} ${isDone ? '!border-[#a9cffb]' : ''}`}>
                    <button
                      type="button"
                      aria-expanded={chapter.id === '01' ? undefined : isOpen}
                      onClick={() => (chapter.id === '01' ? onOpenLesson() : toggle(chapter.id))}
                      className="w-full px-3.5 py-3 md:px-4 flex items-center gap-3 text-left cursor-pointer"
                    >
                      <BookTile highlighted={isDone} />
                      <span className="flex-1 min-w-0">
                        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className="text-[14px] leading-5 font-semibold">{chapter.id} {chapter.title}</span>
                          {chapter.status && <span className={`px-2 py-0.5 rounded text-[10px] leading-[14px] font-semibold ${STATUS_STYLE[chapter.status]}`}>{chapter.status}</span>}
                        </span>
                        <span className="mt-1.5 flex flex-wrap gap-1.5">
                          {CONTENT.map(([Icon, count, label, style]) => (
                            <span key={label} title={`${count} ${label}`} className={`inline-flex items-center gap-1 h-5 px-2 rounded-full text-[11px] font-medium ${style}`}>
                              <Icon className="w-3 h-3" aria-label={label} /> {count}
                            </span>
                          ))}
                        </span>
                      </span>
                      <span className="text-[12px] text-[#94a3b8] whitespace-nowrap">{chapter.time}</span>
                    </button>
                    {isOpen && (
                      <div className="mx-3.5 md:mx-4 py-2.5 border-t border-[#eef2f7] flex flex-wrap items-center justify-between gap-2 text-[12px] leading-[17px] text-[#475569]">
                        <span>{CONTENT.map(([, count, label]) => `${count} ${label}`).join(' · ')}</span>
                        {chapter.id === '01' && (
                          <button type="button" onClick={onOpenLesson} className="h-7 px-3 rounded-lg bg-[#eff6ff] text-[#0062cc] font-semibold hover:bg-[#dbeafe] cursor-pointer">Open chapter</button>
                        )}
                      </div>
                    )}
                  </li>
                );
              })}
              {visible.length === 0 && <li className={`${CARD} p-4 text-[13px] text-[#475569]`}>No chapters match this filter.</li>}
            </ol>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-2">
              <h2 className={SECTION_TITLE}>Notes &amp; resources</h2>
              <span className="text-[12px] text-[#64748b]">Download for offline revision</span>
            </div>
            <ul className="mt-2.5 grid sm:grid-cols-2 gap-2.5">
              {resources.map(({ title, meta, icon: Icon, action, onClick }) => (
                <li key={title} className={`${CARD} px-3.5 py-2.5 flex items-center gap-3`}>
                  <BookTile />
                  <span className="flex-1 min-w-0">
                    <strong className="block text-[13px] leading-5 font-semibold">{title}</strong>
                    <span className="block text-[12px] leading-4 text-[#94a3b8]">{meta}</span>
                  </span>
                  {onClick ? (
                    <button type="button" onClick={onClick} className="h-7 px-3 rounded-lg bg-[#eff6ff] text-[#0062cc] text-[12px] font-semibold cursor-pointer">Start</button>
                  ) : (
                    <button type="button" aria-label={`${action} ${title}`} onClick={() => showNotice(`${title} isn’t available yet.`)} className="p-2 text-[#64748b] hover:text-[#0062cc] cursor-pointer">
                      <Icon className={`w-4 h-4 ${action === 'Play' ? 'fill-current' : ''}`} />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <aside className={`${CARD} p-4`}>
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#eef2f7]">
              <h2 className="text-[10px] leading-4 font-bold tracking-[0.04em] text-[#64748b]">COURSE LEAD FACULTY</h2>
              <span className="px-2 py-0.5 rounded-full bg-[#eaf5ff] text-[#0062cc] text-[10px] leading-4 font-semibold whitespace-nowrap">Verified Mentor</span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#f59e0b] text-white text-[13px] font-semibold flex items-center justify-center shrink-0">SC</span>
              <div>
                <p className="text-[14px] leading-5 font-semibold">Dr. Sarah Chen</p>
                <p className="text-[12px] leading-4 text-[#64748b]">DNP, RN, CCRN · 14 yrs ICU lead</p>
              </div>
            </div>
            <p className="mt-3 text-[12px] leading-[18px] text-[#475569]">
              Former Cardiovascular Intensive Care Nurse Specialist with Johns Hopkins Health System.
              Specialized in NGN clinical priority reasoning.
            </p>
            <button type="button" onClick={() => showNotice('Messaging Dr. Chen isn’t available yet.')} className="mt-3 w-full h-9 rounded-xl border border-[#e1eaf5] bg-[#f8fafc] hover:bg-[#eff4ff] text-[12px] font-semibold cursor-pointer">
              Ask Dr. Chen a Question
            </button>
          </aside>
        </div>
      </main>
    </StudentPageShell>
  );
}
