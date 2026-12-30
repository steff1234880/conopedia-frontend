import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Stethoscope, Volume2 } from 'lucide-react';
import StudentPageShell, { Breadcrumb, CONTAINER, useNotice } from './StudentPageShell';
import { LessonPager, SyllabusCard } from './LessonParts';
import { CARD, LABEL, PAGE_TITLE, SECTION_TITLE, WORD_GAP } from './lessonData';

const STEPS = [
  ['Check the ventricular rate and determine whether the rhythm is regular.', 'Calculate the 6-second count or R-R distance consistency.'],
  ['Look for a P wave before each QRS and compare PR intervals.', 'Verify standard 0.12 - 0.20 sec conduction timing.'],
  ['Measure QRS width and note any new or changing morphology.', 'Identify bundle branch aberrancies or ventricular initiation (>0.12 sec).'],
  ['Correlate the rhythm with vital signs, symptoms, and perfusion.', 'Always validate that electrical activity yields mechanical cardiac output.'],
];

const TEXT_SIZES = [12, 14, 16, 18];

function Heading({ number, children }) {
  return (
    <h2 className={`flex items-center gap-2 text-[#0b1c30] ${SECTION_TITLE}`}>
      <span className="w-6 h-6 rounded-md bg-[#dfefff] text-[#0062cc] text-[12px] flex items-center justify-center shrink-0">{number}</span>
      {children}
    </h2>
  );
}

export default function ReadingLessonPage({ nav, onOpenCourse, onOpenLesson, onOpenItem }) {
  const articleRef = useRef(null);
  const [sizeIndex, setSizeIndex] = useState(1);
  const [isReading, setIsReading] = useState(false);
  const [notice, showNotice] = useNotice();

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  const toggleListen = () => {
    const speech = window.speechSynthesis;
    if (!speech) { showNotice('Listening isn’t supported in this browser.'); return; }
    speech.cancel();
    if (isReading) { setIsReading(false); return; }
    const utterance = new SpeechSynthesisUtterance(articleRef.current.textContent);
    utterance.onend = () => setIsReading(false);
    utterance.onerror = () => setIsReading(false);
    speech.speak(utterance);
    setIsReading(true);
  };

  return (
    <StudentPageShell activeNav="Learn" nav={nav} notice={notice}>
      <main className={`${CONTAINER} ${WORD_GAP} pt-3`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Breadcrumb
            separator="/"
            items={[
              { label: 'Courses', onClick: nav.onNavigateCourses, icon: BookOpen },
              { label: 'Advanced Med-Surgical Nursing', onClick: onOpenCourse },
              { label: 'Lesson 1: Fundamentals', onClick: onOpenLesson },
              { label: 'Assessment priorities' },
            ]}
          />
          <LessonPager itemId="reading" onOpenItem={onOpenItem} />
        </div>

        <div className="mt-3 grid lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)] gap-5 items-start">
          <div className="min-w-0">
            <article className={`${CARD} p-4 md:p-5`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="flex items-center gap-2 text-[12px] leading-4 text-[#64748b]">
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded-full border border-[#cfe3ff] bg-[#eff6ff] text-[#0062cc] text-[11px] font-semibold"><BookOpen className="w-3 h-3" /> Reading</span>
                  4 min read · Lesson 2 of 5
                </p>
                <div className="h-7 px-1 rounded-lg border border-[#e1eaf5] bg-[#f1f5f9] flex items-center text-[12px] font-medium text-[#475569]">
                  <button type="button" aria-label="Smaller text" disabled={sizeIndex === 0} onClick={() => setSizeIndex(sizeIndex - 1)} className="px-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">A-</button>
                  <button type="button" aria-label="Larger text" disabled={sizeIndex === TEXT_SIZES.length - 1} onClick={() => setSizeIndex(sizeIndex + 1)} className="px-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">A+</button>
                  <button type="button" aria-pressed={isReading} onClick={toggleListen} className="pl-2.5 pr-1.5 border-l border-[#cbd5e1] flex items-center gap-1 cursor-pointer"><Volume2 className="w-3.5 h-3.5" /> {isReading ? 'Stop' : 'Listen'}</button>
                </div>
              </div>
              <h1 className={`mt-2 ${PAGE_TITLE}`}>Assessment priorities</h1>
              <p className="pb-3 border-b border-[#eef2f7] text-[13px] leading-5 text-[#64748b]">Advanced Med-Surgical Nursing · Module 1: Hemodynamics &amp; Arrhythmia Triage</p>

              <div ref={articleRef} style={{ fontSize: TEXT_SIZES[sizeIndex] }} className="mt-3.5 leading-[1.6] text-[#45464d]">
                <Heading number={1}>Start with the patient, not the monitor</Heading>
                <p className="mt-1.5">
                  A rhythm strip adds important information, but the patient’s airway, breathing,
                  circulation, and level of consciousness determine urgency. First ask:{' '}
                  <mark className="px-1 rounded border border-[#fbe8a6] bg-[#fffbe6] font-semibold text-[#0b1c30] box-decoration-clone">Is the patient stable right now?</mark>
                </p>

                <aside className="mt-3.5 rounded-2xl border border-[#b9e0f7] bg-gradient-to-br from-[#f5fbff] to-[#e8f5ff] p-4 flex gap-3">
                  <span className="w-8 h-8 rounded-lg border border-[#cfe3ff] bg-white text-[#0062cc] flex items-center justify-center shrink-0"><Stethoscope className="w-4 h-4" /></span>
                  <div className="min-w-0">
                    <p className={`${LABEL} text-[#0062cc]`}>CLINICAL PRIORITY</p>
                    <p className="font-semibold text-[#0b1c30]">New chest pain, hypotension, acute dyspnea, or altered consciousness requires immediate escalation.</p>
                    <p className="mt-1.5 text-[0.88em]">Never delay emergency resuscitation or rapid response calls to print prolonged telemetry strips if hemodynamic instability is present.</p>
                  </div>
                </aside>

                <div className="mt-5"><Heading number={2}>A focused rhythm assessment</Heading></div>
                <p className="mt-1.5">When reviewing telemetry or a 6-second strip at the bedside, proceed through this 4-step sequence systematically:</p>
                <ul className="mt-2.5 pl-5 space-y-2 list-disc marker:text-[#0070f3]">
                  {STEPS.map(([strong, text]) => <li key={strong}><strong className="font-semibold text-[#0b1c30]">{strong}</strong> {text}</li>)}
                </ul>
              </div>
            </article>

            <div className="mt-4 grid sm:grid-cols-2 gap-2.5">
              <button type="button" onClick={() => onOpenItem('video')} className={`${CARD} p-3 flex items-center gap-3 text-left hover:bg-[#fbfdff] cursor-pointer`}>
                <span className="w-8 h-8 rounded-lg bg-[#eff3f8] flex items-center justify-center shrink-0"><ChevronLeft className="w-4 h-4" /></span>
                <span className="text-[13px] leading-[18px] font-semibold"><span className={`block ${LABEL} text-[#64748b]`}>PREVIOUS · LESSON 1</span>Cardiac rhythm basics (Video)</span>
              </button>
              <button type="button" onClick={() => onOpenItem('audio')} className={`${CARD} p-3 flex items-center justify-end gap-3 text-right hover:bg-[#fbfdff] cursor-pointer`}>
                <span className="text-[13px] leading-[18px] font-semibold"><span className={`block ${LABEL} text-[#0062cc]`}>UP NEXT · LESSON 3</span>Clinical cues (Audio)</span>
                <span className="w-8 h-8 rounded-lg bg-[#0070f3] text-white flex items-center justify-center shrink-0"><ChevronRight className="w-4 h-4" /></span>
              </button>
            </div>
          </div>
          <SyllabusCard activeId="reading" onOpenItem={onOpenItem} />
        </div>
      </main>
    </StudentPageShell>
  );
}
