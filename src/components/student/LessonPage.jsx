import React from 'react';
import {
  Activity, ArrowLeft, ArrowRight, BadgeCheck, BookOpen, Brain, CirclePlay, ClipboardList, Clock3,
  Download, FileCheck, FileQuestionMark, Headphones, Info, Lock, MessageSquareText, Play, Video,
} from 'lucide-react';
import StudentPageShell, { CONTAINER, useNotice } from './StudentPageShell';
import { FacultyCard } from './LessonParts';
import { CARD, LABEL, LESSON_ITEMS, PAGE_TITLE, PANEL_TITLE, PRIMARY, SECTION_TITLE, WORD_GAP } from './lessonData';

const BLUE = 'bg-[#e5eeff] text-[#0058be]';

const ANALYTICS = [
  [ClipboardList, '1/1', 'Practice tests', BLUE],
  [Video, '1/1', 'Videos watched', BLUE],
  [Headphones, '1/1', 'Audiobooks', BLUE],
  [BookOpen, '1/1', 'Readables', BLUE],
  [Clock3, '18 min', 'Total time spent', 'bg-[#fee8e6] text-[#c5221f]'],
  [FileCheck, '5/5', 'Assessments', BLUE],
];

const MODULES = {
  video: [CirclePlay, 'COMPLETED', 'bg-[#e2f5e8] text-[#1b6e3c]'],
  reading: [BookOpen, 'COMPLETED', 'bg-[#e2f5e8] text-[#1b6e3c]'],
  audio: [Headphones, 'IN PROGRESS', 'bg-[#dbe6ff] text-[#0058be]'],
  quiz: [FileQuestionMark, 'NEXT', 'bg-[#0058be] text-white'],
  assessment: [BadgeCheck, 'UPCOMING', 'bg-[#e5ecf8] text-[#475569]'],
};
const MODULE_KIND = { quiz: 'Quiz', assessment: 'Assessment' };

const RESOURCES = [
  [Download, 'Lesson notes', 'PDF · 2.4 MB · Available offline', 'bg-[#ffecec] text-[#c5221f]'],
  [Activity, 'Cardiac Strip Guide', 'Cheatsheet · High-Res PDF', BLUE],
];

export default function LessonPage({ nav, onBack, onOpenItem }) {
  const [notice, showNotice] = useNotice();

  return (
    <StudentPageShell activeNav="Learn" nav={nav} notice={notice}>
      <main className={`${CONTAINER} ${WORD_GAP} pt-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button type="button" onClick={onBack} aria-label="Back to course" className="w-9 h-9 rounded-full bg-white shadow-[0_1px_4px_rgba(15,23,42,0.10)] flex items-center justify-center shrink-0 cursor-pointer"><ArrowLeft className="w-4 h-4" /></button>
            <div>
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] leading-4 text-[#475569]">
                <span className={`px-2 rounded-full bg-[#dbe6ff] text-[#0058be] ${LABEL}`}>ADVANCED MED-SURGICAL NURSING</span> Lesson 1 of 24
              </p>
              <h1 className={PAGE_TITLE}>Fundamentals</h1>
            </div>
          </div>
          <button type="button" onClick={() => onOpenItem('audio')} className={`${PRIMARY} h-9 px-4 rounded-full flex items-center gap-2`}><CirclePlay className="w-4 h-4" /> Resume Next Task</button>
        </div>

        <div className="mt-4 grid lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)] gap-5 items-start">
          <div className="min-w-0">
            <div className="flex items-center justify-between gap-2">
              <h2 className={PANEL_TITLE}>Lesson Analytics</h2>
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white text-[11px] leading-4 font-medium"><Info className="w-3 h-3 text-[#0058be]" /> Updated today</span>
            </div>
            <dl className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {ANALYTICS.map(([Icon, value, label, style]) => (
                <div key={label} className="bg-white rounded-2xl shadow-[0_1px_2px_rgba(11,28,48,0.05)] p-3 flex items-center gap-2.5">
                  <span className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${style}`}><Icon className="w-4 h-4" /></span>
                  <div className="flex flex-col-reverse min-w-0">
                    <dt className="text-[12px] leading-4 text-[#475569]">{label}</dt>
                    <dd className="text-[15px] leading-5 font-bold">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <section aria-label="Lesson overview" className="mt-4 rounded-2xl bg-[#eff5ff] p-4">
              <h2 className={`flex items-center gap-2 ${PANEL_TITLE}`}><Brain className="w-4 h-4 text-[#0058be]" /> Lesson overview</h2>
              <p className="mt-1 text-[13px] leading-5 text-[#45464d] text-pretty">
                Understand assessment priorities, recognize changes in patient status, and connect
                clinical findings to safe nursing actions in acute-care telemetry settings.
              </p>
            </section>

            <div className={`mt-4 flex items-center justify-between gap-2 ${LABEL}`}>
              <h2>CURRICULUM MODULES (5)</h2>
              <span className="text-[#0062cc]">2 of 5 Completed</span>
            </div>
            <ol className="mt-1.5 space-y-2">
              {LESSON_ITEMS.map((item) => {
                const [Icon, status, statusStyle] = MODULES[item.id];
                const isCurrent = item.id === 'audio';
                const Arrow = item.locked ? Lock : isCurrent ? Play : ArrowRight;
                return (
                  <li key={item.id}>
                    <button type="button" disabled={item.locked} onClick={() => onOpenItem(item.id)} className={`w-full rounded-2xl shadow-[0_1px_2px_rgba(11,28,48,0.05)] px-3.5 py-2.5 flex items-center gap-3 text-left cursor-pointer disabled:cursor-not-allowed ${item.locked ? 'bg-white/60 text-[#475569]' : 'bg-white hover:bg-[#fbfdff]'} ${isCurrent ? 'border-l-[3px] border-[#0058be]' : ''}`}>
                      <span className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${item.locked ? 'bg-[#eff3fa] text-[#64748b]' : BLUE}`}><Icon className="w-4 h-4" /></span>
                      <span className="flex-1 min-w-0">
                        <span className="block text-[14px] leading-5 font-semibold">{MODULE_KIND[item.id] || item.kind} · {item.title}</span>
                        <span className="block text-[12px] leading-4 text-[#64748b]">{item.meta}</span>
                      </span>
                      <span className={`px-2 rounded-full whitespace-nowrap ${LABEL} ${statusStyle}`}>{status}</span>
                      <span className={`hidden sm:flex w-7 h-7 rounded-full items-center justify-center shrink-0 ${isCurrent ? 'bg-[#0058be] text-white' : 'bg-[#eff4ff] text-[#475569]'}`}><Arrow className="w-3.5 h-3.5" /></span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="mt-5 flex items-center justify-between gap-2">
              <h2 className={SECTION_TITLE}>Notes &amp; resources</h2>
              <button type="button" onClick={() => showNotice('Downloads aren’t available yet.')} className="text-[12px] font-semibold text-[#0058be] cursor-pointer">Download All (Zip)</button>
            </div>
            <ul className="mt-2 grid sm:grid-cols-2 gap-2.5">
              {RESOURCES.map(([Icon, title, meta, style]) => (
                <li key={title}>
                  <button type="button" onClick={() => showNotice(`${title} isn’t available yet.`)} className="w-full bg-white hover:bg-[#fbfdff] rounded-2xl shadow-[0_1px_2px_rgba(11,28,48,0.05)] px-3.5 py-2.5 flex items-center gap-3 text-left cursor-pointer">
                    <span className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${style}`}><Icon className="w-4 h-4" /></span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-[14px] leading-5 font-semibold">{title}</span>
                      <span className="block text-[12px] leading-4 text-[#64748b]">{meta}</span>
                    </span>
                    <span className="w-7 h-7 rounded-full bg-[#eff4ff] text-[#475569] flex items-center justify-center shrink-0"><ArrowRight className="w-3.5 h-3.5" /></span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 space-y-4">
            <section aria-label="Knowledge check" className={`${CARD} !border-[#d7e6f8] !bg-[#e6f1ff] p-4`}>
              <span className="w-8 h-8 rounded-full bg-[#0058be] text-white flex items-center justify-center"><MessageSquareText className="w-4 h-4" /></span>
              <h2 className={`mt-2 ${PANEL_TITLE}`}>Put your learning into practice</h2>
              <p className="mt-0.5 text-[13px] leading-5 text-[#45464d] text-pretty">A quick knowledge check helps you reflect on this lesson and cements key telemetry assessment rules.</p>
              <button type="button" onClick={() => onOpenItem('quiz')} className={`${PRIMARY} mt-3 w-full h-9 rounded-full flex items-center justify-center gap-1.5`}>Take the 5-question check <ArrowRight className="w-3.5 h-3.5" /></button>
            </section>
            <FacultyCard showNotice={showNotice} />
          </div>
        </div>
      </main>
    </StudentPageShell>
  );
}
