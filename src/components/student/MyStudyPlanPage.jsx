import React, { useState } from 'react';
import {
  CalendarCheck, CalendarCog, ChevronRight, CircleCheck, CirclePause, CirclePlay, ClipboardList, Clock,
  Eye, Flame, Home, Hourglass, Lightbulb, MessageCircleQuestion, MoreVertical, Play, SlidersHorizontal,
} from 'lucide-react';
import StudentPageShell, { Breadcrumb, CONTAINER, ProgressBar } from './StudentPageShell';

const TODAY = [
  { state: 'NEXT', subject: 'Pharmacology', topic: 'Cardiac medications', time: '6:30 PM', detail: '18 questions · Beta blockers, ACE inhibitors & Nitrates', icon: MessageCircleQuestion },
  { state: 'UPCOMING', subject: 'Adult health', topic: 'Respiratory care', time: '7:30 PM', detail: 'Practice quiz · Clinical decision scenarios', icon: ClipboardList },
];

const WEEK = [
  { day: 'MON', date: 12, subject: 'Pharmacology', title: 'Dosage calculations', text: 'Pediatric and IV drip rate mastery', time: '6:30 PM', tag: 'bg-[#dfeaff] text-[#0058be]' },
  { day: 'TUE', date: 13, subject: 'Fundamentals', title: 'Safety & infection', text: 'Contact precautions and sterile field protocols', time: '7 PM', tag: 'bg-[#d3e4ec] text-[#334155]' },
  { day: 'THU', date: 15, subject: 'Adult health', title: 'Cardiac care', text: 'Myocardial infarction, rhythm strip triage', time: '6:30 PM', tag: 'bg-[#dde1ff] text-[#334155]' },
  { day: 'SAT', date: 17, subject: 'Mixed review', title: 'Weekly checkpoint', text: 'Comprehensive Next-Gen case questions', time: '10 AM', tag: 'bg-[#cfe2ff] text-[#0b1c30]' },
];

const SUBJECTS = [
  ['Pharmacology', '8 of 14 topics', 57, 78],
  ['Adult health', '6 of 16 topics', 38, 72],
  ['Fundamentals', '5 of 10 topics', 50, 84],
];

// Compact type scale, same as Enroll and Checkout: 24 title, 18 section, 14 card heading,
// 13 body, 12 supporting, 10 label.
const SECTION_TITLE = 'text-[17px] leading-6 md:text-[18px] font-bold tracking-[-0.01em]';
const WORD_GAP = '[word-spacing:1.25px] [&_button]:[word-spacing:1.25px]';
const CARD = 'bg-white border border-[#dce6f2] shadow-[0_1px_2px_rgba(11,28,48,0.03)]';

export default function MyStudyPlanPage({ nav }) {
  const [paused, setPaused] = useState(false);

  return (
    <StudentPageShell activeNav="Learn" nav={nav}>
      <main className={`${CONTAINER} ${WORD_GAP} pt-3`}>
        <Breadcrumb
          separator="/"
          items={[
            { label: 'Home', onClick: nav.onNavigateHome, icon: Home },
            { label: 'Learn', onClick: nav.onNavigateCourses },
            { label: 'Study Plan' },
          ]}
        />

        <div className="mt-2 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h1 className="flex flex-wrap items-center gap-2.5 text-[22px] leading-7 md:text-[24px] md:leading-8 font-bold tracking-[-0.02em]">
              My study plan
              <span className={`inline-flex items-center gap-1.5 px-2.5 h-5 rounded-full border text-[10px] tracking-wide ${paused ? 'border-[#fde2b3] bg-[#fff7e6] text-[#b45309]' : 'border-[#cfe9d3] bg-[#eaf8ec] text-[#166534]'}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${paused ? 'bg-[#f59e0b]' : 'bg-[#4ea564]'}`} /> {paused ? 'PAUSED' : 'ACTIVE'}
              </span>
            </h1>
            <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-[13px] leading-5 text-[#45464d]">
              <CalendarCheck className="w-4 h-4" /> Exam target: <span className="text-[#0b1c30] font-medium">NCLEX-RN · 12 Oct – 18 Dec 2026</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={nav.onNavigateStudySchedule} className="h-9 px-3.5 rounded-full bg-white border border-[#c6c6cd] text-[13px] font-medium flex items-center gap-2 hover:bg-[#eff4ff] cursor-pointer"><SlidersHorizontal className="w-4 h-4 text-[#0058be]" /> Study Settings</button>
            <button type="button" onClick={() => { setPaused(false); nav.onNavigatePractice(); }} className="h-9 px-4 rounded-full bg-[#0070f3] hover:bg-[#0062d6] text-white text-[13px] font-medium flex items-center gap-2 cursor-pointer"><Play className="w-3.5 h-3.5" /> Resume Routine</button>
          </div>
        </div>

        <section aria-label="Overall progress" className={`${CARD} mt-4 p-4 md:p-5 grid lg:grid-cols-[minmax(0,1fr)_auto] gap-4 lg:gap-6 items-center bg-gradient-to-r from-white from-70% to-[#f3f6ff]`}>
          <div>
            <div className="flex flex-wrap items-center gap-2.5 text-[12px] font-medium text-[#45464d]">
              OVERALL PROGRESS 42%
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#dfeaff] text-[#0058be] text-[11px] leading-4 font-semibold"><CircleCheck className="w-3 h-3" /> On track</span>
              <strong className="ml-auto text-[15px] font-bold text-[#0058be]">42%</strong>
            </div>
            <ProgressBar value={42} label="Overall progress" className="mt-2 h-2" barClass="bg-gradient-to-r from-[#0058be] to-[#0070f3]" />
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5 text-[12px] font-semibold text-[#334155]">
              <span className="flex items-center gap-1.5"><CircleCheck className="w-3.5 h-3.5 text-[#0058be]" /> 6 of 14 sessions complete</span>
              <span className="flex items-center gap-1.5"><Hourglass className="w-3.5 h-3.5" /> 74 days to exam</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:w-[340px] xl:w-[380px]">
            {[['Study time', '6h 15m', 'Recorded this week', Clock, 'text-[#0058be]', 'text-[#45464d]'], ['Weekly streak', '3 weeks', 'Personal best!', Flame, 'text-[#e8590c]', 'text-[#d9480f]']].map(([label, value, note, Icon, iconColor, noteColor]) => (
              <div key={label} className="border border-[#dbe8f7] bg-[#f3f9ff] px-2.5 sm:px-3.5 py-2.5">
                <p className="flex items-center justify-between text-[12px] leading-4 text-[#45464d]">{label} <Icon className={`w-4 h-4 ${iconColor}`} /></p>
                <p className="mt-1 text-[20px] md:text-[22px] leading-7 font-bold tracking-[-0.02em]">{value}</p>
                <p className={`text-[11px] leading-4 font-semibold ${noteColor}`}>{note}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-5 grid lg:grid-cols-[minmax(0,2.32fr)_minmax(0,1fr)] gap-5 items-start">
          <div className="min-w-0">
            <div className="flex items-center justify-between gap-2">
              <h2 className={`flex items-center gap-2 ${SECTION_TITLE}`}>Today’s sessions <span className="px-2 py-0.5 rounded-full bg-[#dfeaff] text-[#0058be] text-[11px] leading-4 font-semibold tracking-normal whitespace-nowrap">2 planned</span></h2>
              <span className="text-[12px] text-[#64748b] whitespace-nowrap">All times EDT</span>
            </div>
            <div className="mt-3 space-y-2.5">
              {TODAY.map(({ state, subject, topic, time, detail, icon: Icon }) => {
                const isNext = state === 'NEXT';
                return (
                  <article key={state} className={`${CARD} px-4 py-3 ${isNext ? '!border-[#7fb0e6]' : ''}`}>
                    <div className="pb-2.5 border-b border-[#eef2f7] flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[12px] leading-4 text-[#45464d]">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#dde6ff] text-[10px] leading-4 font-bold text-[#0b1c30]">{state}</span>
                      <span className={isNext ? 'text-[#0058be]' : ''}>{subject}</span>
                      <span aria-hidden="true" className="w-1 h-1 rounded-full bg-[#c6c6cd]" />
                      <span className="text-[#64748b]">{topic}</span>
                      <span className="sm:ml-auto flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> <strong className="font-semibold text-[#0b1c30]">{time}</strong> (45 min)</span>
                    </div>
                    <div className="mt-2.5 flex flex-col sm:flex-row sm:items-center gap-3">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <span className="w-9 h-9 rounded-full bg-[#eff4ff] text-[#0058be] flex items-center justify-center shrink-0"><Icon className="w-4 h-4" /></span>
                        <div>
                          <h3 className="text-[14px] leading-5 font-semibold">{subject} · {topic}</h3>
                          <p className="text-[12px] leading-[17px] text-[#45464d]">{detail}</p>
                        </div>
                      </div>
                      {isNext ? (
                        <button type="button" onClick={nav.onNavigatePractice} className="h-9 px-5 rounded-xl bg-[#0062cc] hover:bg-[#0054b0] text-white text-[13px] font-semibold cursor-pointer">Start session</button>
                      ) : (
                        <button type="button" onClick={nav.onNavigatePractice} className="h-9 px-4 rounded-full bg-[#dfeaff] hover:bg-[#cfe0ff] text-[13px] font-medium flex items-center justify-center gap-2 cursor-pointer">Preview <Eye className="w-4 h-4 text-[#45464d]" /></button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between gap-2">
              <h2 className={SECTION_TITLE}>Upcoming week</h2>
              <button type="button" onClick={nav.onNavigateStudySchedule} className="flex items-center gap-1 text-[12px] font-medium text-[#0058be] cursor-pointer">View calendar <ChevronRight className="w-3.5 h-3.5" /></button>
            </div>
            <ul className={`${CARD} mt-3 divide-y divide-[#e8eef6]`}>
              {WEEK.map((s, i) => (
                <li key={s.date} className="px-3 sm:px-4 py-3 flex items-center gap-2 sm:gap-3">
                  <span className={`w-10 h-11 rounded-xl flex flex-col items-center justify-center shrink-0 ${i === 0 ? 'bg-[#0062cc] text-white' : 'bg-[#f1f6fb]'}`}>
                    <span className="text-[10px] leading-[14px]">{s.day}</span><span className="text-[14px] leading-[18px] font-semibold">{s.date}</span>
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] leading-4 font-semibold ${s.tag}`}>{s.subject}</span>
                      <h3 className="text-[14px] leading-5 font-semibold">{s.title}</h3>
                    </div>
                    <p className="mt-0.5 text-[12px] leading-[17px] text-[#64748b]">{s.text}</p>
                  </div>
                  <p className="text-right text-[11px] leading-4 text-[#45464d] font-medium whitespace-nowrap"><strong className="block text-[12px] font-semibold text-[#0b1c30]">{s.time}</strong>2 × 45 min</p>
                  <button type="button" onClick={nav.onNavigateStudySchedule} aria-label={`Edit ${s.title} in study schedule`} className="-mr-1 sm:mr-0 p-1 md:mx-1 text-[#45464d] cursor-pointer"><MoreVertical className="w-4 h-4" /></button>
                </li>
              ))}
            </ul>
          </div>

          <aside className="min-w-0 space-y-4">
            <section className={`${CARD} p-4`}>
              <div className="pb-2.5 border-b border-[#eef2f7] flex items-center justify-between">
                <h2 className="text-[14px] leading-5 font-bold">Subjects &amp; topics</h2>
                <button type="button" onClick={nav.onNavigateCourses} className="flex items-center gap-1 text-[12px] font-medium text-[#0058be] cursor-pointer">See details <ChevronRight className="w-3 h-3" /></button>
              </div>
              <ul className="mt-3 space-y-3">
                {SUBJECTS.map(([name, topics, progress, accuracy]) => (
                  <li key={name}>
                    <p className="flex justify-between gap-2 text-[13px] leading-5"><span>{name}</span><strong className="text-[12px] font-semibold text-[#0058be]">{progress}% progress</strong></p>
                    <p className="mb-1.5 flex justify-between gap-2 text-[12px] leading-4"><span className="text-[#64748b]">{topics}</span><span className="text-[#334155]">{accuracy}% quiz accuracy</span></p>
                    <ProgressBar value={progress} label={`${name} progress`} />
                  </li>
                ))}
              </ul>
            </section>

            <section className={`${CARD} p-4`}>
              <h2 className="text-[14px] leading-5 font-bold">Plan settings</h2>
              <button type="button" onClick={nav.onNavigateStudySchedule} className="mt-3 w-full h-9 rounded-full border border-[#c6c6cd] text-[13px] font-medium text-[#0058be] flex items-center justify-center gap-2 hover:bg-[#eff4ff] cursor-pointer"><CalendarCog className="w-4 h-4" /> Adjust study plan</button>
              <button type="button" onClick={() => setPaused(!paused)} className="mt-2 w-full h-9 rounded-full bg-[#eff4ff] hover:bg-[#e2ebff] text-[13px] font-medium text-[#45464d] flex items-center justify-center gap-2 cursor-pointer">
                {paused ? <CirclePlay className="w-4 h-4" /> : <CirclePause className="w-4 h-4" />} {paused ? 'Resume plan' : 'Pause plan'}
              </button>
              <p className="mt-2.5 text-center text-[12px] leading-[17px] text-[#64748b]">Pausing keeps your progress and future schedule.</p>
            </section>

            <section className="border border-[#d3e3f8] bg-[#eff6ff] p-4 flex gap-2.5">
              <Lightbulb className="mt-0.5 w-4 h-4 text-[#0058be] shrink-0" />
              <div>
                <h2 className="text-[13px] leading-5 font-semibold">NCLEX-RN Test Readiness</h2>
                <p className="mt-0.5 text-[12px] leading-[17px] text-[#45464d]">Completing today’s 2 scheduled sessions keeps your target pace on track for 12 Oct.</p>
              </div>
            </section>
          </aside>
        </div>
      </main>
    </StudentPageShell>
  );
}
