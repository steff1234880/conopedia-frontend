import React, { useState } from 'react';
import {
  ArrowRight, BookOpen, ChevronDown, ChevronRight, CircleCheck, CirclePlay, Clock3, FileText,
  Lock, Stethoscope,
} from 'lucide-react';
import StudentPageShell, { Breadcrumb, CONTAINER, ProgressBar, useNotice } from './StudentPageShell';
import { FacultyCard } from './LessonParts';
import { CARD, LABEL, PAGE_TITLE, PANEL_TITLE, PRIMARY, SECTION_TITLE, WORD_GAP } from './lessonData';

const CHAPTERS = [
  { id: '01', title: 'Fundamentals', status: 'Completed', summary: 'Completed · 6 lessons (Core fluids, electrolytes, triage basics & documentation)', score: 'Score: 96% Mastery', extra: '4 videos · 2 clinical simulations' },
  { id: '02', title: 'Patient safety', status: 'Completed', summary: 'Completed · 5 lessons (Fall protocols, surgical asepsis, sterile fields & HIPAA guidelines)', score: 'Score: 92% Mastery', extra: '5 quizzes passed' },
  { id: '03', title: 'Cardiovascular care', status: 'In Progress', summary: 'In progress · Lesson 08 of 12' },
  { id: '04', title: 'Pharmacology', status: 'Upcoming', summary: 'Up next · 8 lessons', detail: 'Cardiac glycosides, beta-blockers, anticoagulants & emergency dosing math', unlock: 'Unlocks after Chapter 03 completion' },
  { id: '05', title: 'Respiratory Nursing & Critical Care', status: 'Upcoming', summary: 'Upcoming · 6 lessons', detail: 'Mechanical ventilation, arterial blood gas interpretation & chest tube management' },
];

// Totals for the whole course; only the first five chapters have content so far.
const FILTERS = [['All', 24], ['In Progress', 1], ['Completed', 16], ['Upcoming', 7]];

const STATUS_STYLE = {
  Completed: 'bg-[#dcfce9] text-[#047857]',
  'In Progress': 'bg-[#dbeafe] text-[#0062cc]',
  Upcoming: 'bg-[#eef2f7] text-[#475569]',
};

function Chapter({ chapter, onReview, onContinue, onViewLessons }) {
  const isActive = chapter.status === 'In Progress';
  const isUpcoming = chapter.status === 'Upcoming';
  return (
    <li className={`${CARD} relative overflow-hidden p-3.5 md:px-4 flex gap-3 ${isActive ? '!border-2 !border-[#3b9af5] before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-[#0070f3]' : ''} ${isUpcoming ? '!bg-white/60' : ''}`}>
      <span className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${isActive ? 'bg-[#eff6ff] border-[#bfdcff] text-[#0062cc]' : 'bg-[#f8fafc] border-[#e1eaf5] text-[#334155]'}`}><BookOpen className="w-4 h-4" /></span>
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <h3 className={`text-[14px] leading-5 font-semibold ${isUpcoming ? 'text-[#334155]' : ''}`}>{chapter.id} {chapter.title}</h3>
          <span className="flex items-center gap-2">
            <span className={`px-2 py-0.5 rounded-full ${LABEL} ${STATUS_STYLE[chapter.status]}`}>{chapter.status.toUpperCase()}</span>
            {chapter.score && <button type="button" aria-label={`Review ${chapter.title}`} onClick={() => onReview(chapter)} className="h-7 px-2.5 rounded-lg border border-[#d9e2ec] bg-white hover:bg-[#f8fafc] text-[12px] font-medium cursor-pointer">Review</button>}
          </span>
        </div>
        <p className={`mt-0.5 text-[12px] leading-[17px] ${isActive ? 'font-medium text-[#0062cc]' : 'text-[#64748b]'}`}>{chapter.summary}</p>
        {chapter.score && (
          <p className="mt-1 flex flex-wrap items-center gap-x-3 text-[12px] leading-4 text-[#64748b]">
            <span className="flex items-center gap-1 font-semibold text-[#047857]"><CircleCheck className="w-3.5 h-3.5" /> {chapter.score}</span>
            <span>{chapter.extra}</span>
          </p>
        )}
        {chapter.detail && <p className="mt-0.5 text-[12px] leading-[17px] text-[#64748b]">{chapter.detail}</p>}
        {chapter.unlock && <p className="mt-1 flex items-center gap-1.5 text-[11px] leading-4 text-[#64748b]"><Lock className="w-3 h-3" /> {chapter.unlock}</p>}
        {isActive && (
          <>
            <div className="mt-2.5 rounded-xl border border-[#eef2f7] bg-[#f8fafc] p-3">
              <p className="mb-1.5 flex justify-between gap-2 text-[12px] leading-4 font-semibold"><span>Lesson 08: Bedside Arrhythmia Recognition</span><span className="text-[#0062cc]">67%</span></p>
              <ProgressBar value={67} label="Lesson 08 progress" className="h-1.5" barClass="bg-[#0070f3]" />
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-4">
              <button type="button" onClick={onContinue} className={`${PRIMARY} h-8 px-3.5 rounded-full flex items-center gap-1.5`}>Continue Lesson 08 <ChevronRight className="w-3.5 h-3.5" /></button>
              <button type="button" onClick={onViewLessons} className="text-[12px] font-medium text-[#334155] hover:text-[#0062cc] cursor-pointer">View all 12 lessons</button>
            </div>
          </>
        )}
      </div>
    </li>
  );
}

export default function CourseProgressPage({ nav, onOpenCourse, onOpenLesson, onOpenGuides }) {
  const [filter, setFilter] = useState('All');
  const [notice, showNotice] = useNotice();

  const visible = CHAPTERS.filter((c) => filter === 'All' || c.status === filter);
  const remaining = FILTERS.find(([name]) => name === filter)[1] - visible.length;
  const resumeLesson = () => showNotice('Lesson 08 isn’t available yet.');

  const resources = [
    [BookOpen, 'Med-Surg Study Guide', 'PDF · 2.4 MB · High Yield'],
    [BookOpen, 'Cardiovascular case review', 'Video · 12 min · Sim Lab'],
    [BookOpen, 'Pharmacology practice set', 'Quiz · 10 questions', nav.onNavigatePractice],
    [FileText, 'Lab Values & Triage Pocket Card', 'PDF · 1.8 MB · Quick Ref'],
  ];

  return (
    <StudentPageShell activeNav="Learn" nav={nav} notice={notice}>
      <main className={`${CONTAINER} ${WORD_GAP} pt-3`}>
        <Breadcrumb
          items={[
            { label: 'Courses', onClick: nav.onNavigateCourses },
            { label: 'NCLEX-RN Core', onClick: onOpenCourse },
            { label: 'Advanced Med-Surgical Nursing' },
          ]}
        />
        <h1 className={`mt-2 ${PAGE_TITLE}`}>Advanced <span className="whitespace-nowrap">Med-Surgical</span> Nursing</h1>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12px] leading-4 text-[#64748b]">
          <span className="px-2.5 py-0.5 rounded-full border border-[#cfe3ff] bg-[#eff6ff] text-[#0062cc] text-[11px] font-semibold">NCLEX-RN Prep</span>
          <span className="flex items-center gap-1.5"><Clock3 className="w-3.5 h-3.5" /> 60 Hours of Guided Content</span>
          <span className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" /> 24 Chapters</span>
        </div>

        <div className="mt-4 grid lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)] gap-5 items-start">
          <div className="min-w-0">
            <section aria-label="Your progress" className="rounded-2xl border border-[#cfe3fb] bg-gradient-to-br from-[#f3f8ff] to-[#e6f1ff] p-4 md:p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className={`${LABEL} text-[#0062cc]`}>LEARNING MOMENTUM</p>
                  <h2 className={SECTION_TITLE}>Your progress</h2>
                </div>
                <p className="px-3 py-1 rounded-full border border-[#d7e6f8] bg-white text-[12px] text-[#475569] whitespace-nowrap"><strong className="text-[17px] font-bold text-[#0062cc]">64%</strong> completed</p>
              </div>
              <ProgressBar value={64} label="Course progress" className="mt-3 h-2" barClass="bg-gradient-to-r from-[#0070f3] to-[#38b6f1]" />
              <div className="mt-2 flex flex-wrap justify-between gap-x-3 text-[12px] leading-4 text-[#475569]">
                <span>16 of 24 chapters complete. Keep your momentum.</span>
                <span className="text-[#64748b]">8 chapters remaining</span>
              </div>
              <div className="mt-3.5 rounded-xl border border-[#d7e6f8] bg-white/80 p-2.5 flex flex-wrap items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#0b1c30] text-[#5cc8f5] flex items-center justify-center shrink-0"><CirclePlay className="w-4 h-4" /></span>
                <p className="flex-1 min-w-[180px] text-[13px] leading-[18px] font-semibold">
                  <span className="block text-[12px] leading-4 font-normal text-[#64748b]">Current Active Lesson</span>
                  Lesson 08: Bedside Arrhythmia &amp; Telemetry Monitoring
                </p>
                <button type="button" onClick={resumeLesson} className={`${PRIMARY} h-9 px-4 rounded-full w-full sm:w-auto`}>Resume lesson 08</button>
              </div>
            </section>

            <div className="mt-5 pb-2.5 border-b border-[#e1eaf5] flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className={SECTION_TITLE}>Course content</h2>
                <p className="text-[12px] leading-4 text-[#64748b]">24 structured chapters · Accredited NCLEX syllabus</p>
              </div>
              <div role="group" aria-label="Filter chapters" className="p-1 rounded-xl bg-[#eff3f8] flex flex-wrap gap-0.5">
                {FILTERS.map(([name, count]) => (
                  <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)} className={`h-7 px-2.5 rounded-lg text-[12px] font-medium whitespace-nowrap cursor-pointer ${filter === name ? 'bg-white shadow-sm' : 'text-[#475569] hover:bg-white/60'}`}>{name} ({count})</button>
                ))}
              </div>
            </div>

            <ol className="mt-3 space-y-2.5">
              {visible.map((chapter) => (
                <Chapter
                  key={chapter.id}
                  chapter={chapter}
                  onReview={(c) => (c.id === '01' ? onOpenLesson() : showNotice(`${c.title} isn’t available yet.`))}
                  onContinue={resumeLesson}
                  onViewLessons={() => showNotice('The full lesson list isn’t available yet.')}
                />
              ))}
            </ol>
            {remaining > 0 && (
              <button type="button" onClick={() => showNotice('More chapters aren’t available yet.')} className="mt-3 mx-auto h-8 px-4 rounded-full bg-[#eff5ff] hover:bg-[#dfeaff] text-[#0062cc] text-[12px] font-semibold flex items-center gap-1.5 cursor-pointer">
                Show {remaining} more chapters <ChevronDown className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="min-w-0 space-y-4">
            <section aria-label="Notes and resources" className={`${CARD} p-4`}>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className={PANEL_TITLE}>Notes &amp; resources</h2>
                  <p className="text-[12px] leading-4 text-[#64748b]">Curated clinical reference files</p>
                </div>
                <button type="button" onClick={onOpenGuides} className="flex items-center gap-1 text-[12px] font-semibold text-[#0062cc] whitespace-nowrap cursor-pointer">View all <ArrowRight className="w-3 h-3" /></button>
              </div>
              <ul className="mt-3 space-y-2">
                {resources.map(([Icon, title, meta, onClick]) => (
                  <li key={title}>
                    <button type="button" onClick={onClick || (() => showNotice(`${title} isn’t available yet.`))} className="w-full px-3 py-2 rounded-xl border border-[#e8eef5] hover:bg-[#f8fbff] flex items-center gap-2.5 text-left cursor-pointer">
                      <span className="w-8 h-8 rounded-lg border border-[#e8eef5] flex items-center justify-center shrink-0"><Icon className="w-4 h-4" /></span>
                      <span className="flex-1 min-w-0">
                        <span className="block text-[13px] leading-[18px] font-semibold">{title}</span>
                        <span className="block text-[12px] leading-4 text-[#64748b]">{meta}</span>
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#94a3b8]" />
                    </button>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-label="Cardiovascular readiness" className="rounded-2xl bg-gradient-to-br from-[#0b1330] via-[#0c1a45] to-[#0b3a94] text-white p-4 shadow-[0_8px_20px_rgba(11,28,48,0.18)]">
              <p className="flex items-center justify-between gap-2 text-[11px] leading-4">
                <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-white/15 bg-white/10 font-semibold text-[#8be9f5]"><span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee]" /> Readiness Score</span>
                <span className="text-white/70">NCLEX-RN NextGen</span>
              </p>
              <h2 className={`mt-3 ${PANEL_TITLE}`}>Cardiovascular Readiness</h2>
              <p className="mt-0.5 text-[12px] leading-[17px] text-white/75">Based on quiz performances &amp; clinical simulation responses.</p>
              <p className="mt-3 mb-1.5 flex justify-between text-[12px] leading-4 font-semibold"><span className="text-[#5eead4]">High Confidence Level</span> 88%</p>
              <div role="progressbar" aria-label="Cardiovascular readiness" aria-valuenow={88} aria-valuemin={0} aria-valuemax={100} className="h-1.5 rounded-full bg-white/20 overflow-hidden"><div className="h-full w-[88%] rounded-full bg-gradient-to-r from-[#22d3ee] to-[#34d399]" /></div>
              <button type="button" onClick={nav.onNavigateStudySchedule} className="mt-3 w-full h-9 rounded-xl bg-white hover:bg-[#e8f1ff] text-[#0b1c30] text-[12px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer">Schedule Practice Mock Exam <ArrowRight className="w-3.5 h-3.5" /></button>
            </section>

            <FacultyCard showNotice={showNotice} />

            <section aria-label="Live clinical hours" className={`${CARD} p-3.5 flex items-center gap-3`}>
              <span className="w-9 h-9 rounded-xl border border-[#d7e6f8] bg-[#f3f8ff] flex items-center justify-center shrink-0"><Stethoscope className="w-4 h-4 text-[#475569]" /></span>
              <p className="flex-1 min-w-0 text-[12px] leading-4 text-[#475569]">
                <strong className="block text-[11px] font-bold text-[#0b1c30]">LIVE CLINICAL HOURS</strong>
                Tomorrow with Dr. Sarah Chen
                <span className="block font-semibold text-[#0062cc]">Thursday · 4:00 PM EST (Q&amp;A)</span>
              </p>
              <button type="button" onClick={nav.onNavigateLiveClasses} className="h-7 px-3 rounded-lg bg-[#eff3f8] hover:bg-[#e2e8f0] text-[12px] font-semibold cursor-pointer">Join</button>
            </section>
          </div>
        </div>
      </main>
    </StudentPageShell>
  );
}
