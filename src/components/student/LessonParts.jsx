import React, { useState } from 'react';
import {
  BookOpen, Check, ChevronLeft, ChevronRight, ClipboardList, Clock3, Download, Plus,
} from 'lucide-react';
import { CARD, LABEL, LESSON_ITEMS, PANEL_TITLE, PRIMARY, formatTime } from './lessonData';

/** "2 of 5" with previous / next step buttons. */
export function LessonPager({ itemId, onOpenItem }) {
  const index = LESSON_ITEMS.findIndex((item) => item.id === itemId);
  const previous = LESSON_ITEMS[index - 1];
  const next = LESSON_ITEMS[index + 1];
  return (
    <div className="flex items-center gap-2 shrink-0">
      <button type="button" disabled={!previous} aria-label={previous ? `Previous: ${previous.title}` : 'No previous step'} onClick={() => onOpenItem(previous.id)} className="w-8 h-8 rounded-full bg-[#eff4ff] hover:bg-[#dfeaff] flex items-center justify-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
        <ChevronLeft className="w-4 h-4" />
      </button>
      <span className="text-[11px] font-semibold text-[#475569] whitespace-nowrap">{index + 1} of {LESSON_ITEMS.length}</span>
      <button type="button" aria-label={`Next: ${next.title}`} onClick={() => onOpenItem(next.id)} className="w-8 h-8 rounded-full bg-[#0070f3] hover:bg-[#0060d1] text-white flex items-center justify-center cursor-pointer">
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

export function SyllabusCard({ activeId, onOpenItem }) {
  const activeIndex = LESSON_ITEMS.findIndex((item) => item.id === activeId);
  return (
    <aside aria-label="Lesson 1 syllabus" className={`${CARD} p-4`}>
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[13px] leading-5 font-bold">LESSON 1 SYLLABUS</h2>
        <span className="px-2 py-0.5 rounded-full bg-[#eaf5ff] text-[#0062cc] text-[11px] leading-4 font-semibold whitespace-nowrap">40% Complete</span>
      </div>
      <ol className="mt-2.5 relative before:absolute before:left-[13px] before:top-4 before:bottom-4 before:w-0.5 before:bg-[#e8eef5]">
        {LESSON_ITEMS.map((item, i) => {
          const isActive = i === activeIndex;
          const isDone = i < activeIndex;
          return (
            <li key={item.id}>
              <button
                type="button"
                disabled={item.locked}
                aria-current={isActive ? 'step' : undefined}
                onClick={() => onOpenItem(item.id)}
                className="relative w-full py-1 flex items-center gap-2.5 text-left cursor-pointer disabled:cursor-not-allowed disabled:text-[#64748b]"
              >
                <span className={`w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-[11px] font-semibold shrink-0 ${isDone ? 'bg-[#10b981] text-white' : isActive ? 'bg-[#0070f3] text-white ring-2 ring-[#dbeafe]' : 'bg-[#e8eef5] text-[#475569]'}`}>
                  {isDone && <Check className="w-3.5 h-3.5" aria-label="Completed" />}
                  {isActive && <span className="w-2 h-2 rounded-full bg-white" />}
                  {!isDone && !isActive && i + 1}
                </span>
                <span className={`flex-1 min-w-0 text-[12px] leading-4 ${isActive ? 'px-2 py-1.5 rounded-lg border border-[#bfe0fb] bg-[#f4faff]' : ''}`}>
                  <span className={`block ${isActive ? 'font-semibold text-[#0062cc]' : 'text-[#64748b]'}`}>Lesson {i + 1} · {item.kind}</span>
                  <span className={item.locked ? '' : 'font-medium'}>{item.title}</span>
                </span>
                <span className={`text-[11px] whitespace-nowrap ${isActive ? 'font-semibold text-[#0062cc]' : 'text-[#64748b]'}`}>{item.length}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </aside>
  );
}

export function FacultyCard({ showNotice }) {
  return (
    <aside aria-label="Course lead faculty" className={`${CARD} p-4`}>
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#eef2f7]">
        <h2 className={`${LABEL} text-[#64748b]`}>COURSE LEAD FACULTY</h2>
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
  );
}

/** Lesson notes, each tied to a playback time. */
export function NotesPanel({ notes, time, onAdd }) {
  const [draft, setDraft] = useState(null);
  const isWriting = draft !== null;
  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className={PANEL_TITLE}>Notes</h2>
          <p className="text-[12px] leading-4 text-[#64748b]">Synced to {formatTime(time)} in this lesson</p>
        </div>
        <button type="button" aria-label="Write a note" onClick={() => setDraft(draft ?? '')} className="w-8 h-8 rounded-full bg-[#e8f5ff] hover:bg-[#d3ebff] text-[#0062cc] flex items-center justify-center cursor-pointer"><Plus className="w-4 h-4" /></button>
      </div>
      <ul className="mt-3 space-y-2">
        {notes.map((note) => (
          <li key={note.id} className="rounded-xl border border-[#d9e6f2] bg-[#f3f8fc] p-3">
            <p className="flex items-center justify-between gap-2 text-[12px] leading-4 text-[#475569]">
              <span className="flex items-center gap-1.5"><Clock3 className="w-3.5 h-3.5" /> {formatTime(note.at)}</span>
              <span className="px-2 py-0.5 rounded-full bg-[#e6f5ff] text-[#0062cc] text-[11px] font-medium">{note.tag}</span>
            </p>
            <p className="mt-1.5 text-[13px] leading-[18px] break-words">{note.text}</p>
            <p className="mt-1.5 flex items-center gap-1.5 text-[12px] leading-4 text-[#64748b]"><ClipboardList className="w-3.5 h-3.5 text-[#0062cc]" /> Saved to lesson notes</p>
          </li>
        ))}
      </ul>
      <form
        className="mt-3 pt-3 border-t border-[#eef2f7]"
        onSubmit={(e) => {
          e.preventDefault();
          if (!isWriting) { setDraft(''); return; }
          if (!draft.trim()) return;
          onAdd({ id: Date.now(), at: time, tag: 'My note', text: draft.trim() });
          setDraft(null);
        }}
      >
        {isWriting && (
          <textarea autoFocus aria-label="New note" rows={3} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Write your note..." className="mb-2 block w-full resize-none rounded-xl border border-[#cbd5e1] p-2.5 text-[13px] leading-5 outline-none focus:border-[#0062cc] focus:ring-1 focus:ring-[#0062cc]" />
        )}
        <div className="flex items-center gap-3">
          <button type="submit" className={`${PRIMARY} h-9 px-4 rounded-xl whitespace-nowrap`}>{isWriting ? 'Save note' : 'Add note'}</button>
          <p className="text-[12px] leading-4 text-[#64748b]">Add a note tied to the current timestamp.</p>
        </div>
      </form>
    </>
  );
}

const MATERIALS = [
  [Download, 'Lesson slides (PDF)', '12 pages · 2.4 MB'],
  [BookOpen, 'Rhythm strip cheat sheet', 'Quick reference · 1 page'],
  [Download, 'Practice quiz (PDF)', '5 questions · 1.1 MB'],
];

export function MaterialsPanel({ showNotice }) {
  return (
    <>
      <h2 className={PANEL_TITLE}>Study materials</h2>
      <p className="text-[12px] leading-4 text-[#64748b]">Downloadable resources for this lesson</p>
      <ul className="mt-3 space-y-2">
        {MATERIALS.map(([Icon, title, meta]) => (
          <li key={title}>
            <button type="button" onClick={() => showNotice(`${title} isn’t available yet.`)} className="w-full p-2 pr-3.5 rounded-full border border-[#e1eaf5] hover:bg-[#f8fbff] flex items-center gap-2.5 text-left cursor-pointer">
              <span className="w-8 h-8 rounded-full bg-[#e8f5ff] flex items-center justify-center shrink-0"><Icon className="w-4 h-4" /></span>
              <span className="flex-1 min-w-0">
                <span className="block text-[13px] leading-[18px] font-medium">{title}</span>
                <span className="block text-[12px] leading-4 text-[#64748b]">{meta}</span>
              </span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
