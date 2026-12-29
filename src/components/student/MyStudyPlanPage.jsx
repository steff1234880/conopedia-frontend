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

const CARD = 'bg-white border border-[#dce6f2] shadow-[0_1px_2px_rgba(11,28,48,0.03)]';

export default function MyStudyPlanPage({ nav }) {
  const [paused, setPaused] = useState(false);

  return (
    <StudentPageShell activeNav="Learn" nav={nav}>
      <main className={`${CONTAINER} pt-5 md:pt-8`}>
        <Breadcrumb
          separator="/"
          items={[
            { label: 'Home', onClick: nav.onNavigateHome, icon: Home },
            { label: 'Learn', onClick: nav.onNavigateCourses },
            { label: 'Study Plan' },
          ]}
        />

        <div className="mt-3 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="flex flex-wrap items-center gap-3 text-[28px] md:text-[36px] leading-[1.25] font-bold tracking-[-0.02em]">
              My study plan
              <span className={`inline-flex items-center gap-1.5 px-3 h-6 rounded-full border text-[11px] tracking-wide ${paused ? 'border-[#fde2b3] bg-[#fff7e6] text-[#b45309]' : 'border-[#cfe9d3] bg-[#eaf8ec] text-[#166534]'}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${paused ? 'bg-[#f59e0b]' : 'bg-[#4ea564]'}`} /> {paused ? 'PAUSED' : 'ACTIVE'}
              </span>
            </h1>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 text-[14px] text-[#45464d]">
              <CalendarCheck className="w-4 h-4" /> Exam target: <span className="text-[#0b1c30] font-medium">NCLEX-RN · 12 Oct – 18 Dec 2026</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={nav.onNavigateStudySchedule} className="h-[46px] px-4 rounded-full bg-white border border-[#c6c6cd] text-[14px] font-medium flex items-center gap-2 hover:bg-[#eff4ff] cursor-pointer"><SlidersHorizontal className="w-4 h-4 text-[#0058be]" /> Study Settings</button>
            <button type="button" onClick={() => { setPaused(false); nav.onNavigatePractice(); }} className="h-[46px] px-5 rounded-full bg-[#0070f3] hover:bg-[#0062d6] text-white text-[14px] font-medium flex items-center gap-2.5 cursor-pointer"><Play className="w-3.5 h-3.5" /> Resume Routine</button>
          </div>
        </div>

        <section aria-label="Overall progress" className={`${CARD} mt-7 md:mt-9 p-5 md:p-8 grid lg:grid-cols-[minmax(0,1fr)_auto] gap-6 items-center bg-gradient-to-r from-white from-70% to-[#f3f6ff]`}>
          <div>
            <div className="flex flex-wrap items-center gap-3 text-[14px] font-medium text-[#45464d]">
              OVERALL PROGRESS 42%
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#dfeaff] text-[#0058be] text-[12px] font-semibold"><CircleCheck className="w-3 h-3" /> On track</span>
              <strong className="ml-auto text-[18px] font-bold text-[#0058be]">42%</strong>
            </div>
            <ProgressBar value={42} label="Overall progress" className="mt-3 h-3" barClass="bg-gradient-to-r from-[#0058be] to-[#0070f3]" />
            <div className="mt-5 flex flex-wrap gap-x-9 gap-y-2 text-[14px] font-semibold text-[#334155]">
              <span className="flex items-center gap-2"><CircleCheck className="w-4 h-4 text-[#0058be]" /> 6 of 14 sessions complete</span>
              <span className="flex items-center gap-2"><Hourglass className="w-4 h-4" /> 74 days to exam</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:w-[400px] xl:w-[460px]">
            {[['Study time', '6h 15m', 'Recorded this week', Clock, 'text-[#0058be]', 'text-[#45464d]'], ['Weekly streak', '3 weeks', 'Personal best!', Flame, 'text-[#e8590c]', 'text-[#d9480f]']].map(([label, value, note, Icon, iconColor, noteColor]) => (
              <div key={label} className="border border-[#dbe8f7] bg-[#f3f9ff] p-3.5 md:p-4">
                <p className="flex items-center justify-between text-[13px] text-[#45464d]">{label} <Icon className={`w-[18px] h-[18px] ${iconColor}`} /></p>
                <p className="mt-2.5 text-[22px] md:text-[28px] leading-9 font-bold tracking-[-0.02em]">{value}</p>
                <p className={`text-[11px] leading-5 font-semibold ${noteColor}`}>{note}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-8 grid lg:grid-cols-[minmax(0,2.32fr)_minmax(0,1fr)] gap-6 items-start">
          <div className="min-w-0">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-[20px] leading-7 font-semibold">Today’s sessions <span className="px-2 py-0.5 rounded-full bg-[#dfeaff] text-[#0058be] text-[11px] leading-4 font-semibold whitespace-nowrap">2 planned</span></h2>
              <span className="text-[13px] text-[#64748b] whitespace-nowrap">All times EDT</span>
            </div>
            <div className="mt-4 space-y-4">
              {TODAY.map(({ state, subject, topic, time, detail, icon: Icon }) => {
                const isNext = state === 'NEXT';
                return (
                  <article key={state} className={`${CARD} px-4 md:px-6 py-5 ${isNext ? '!border-[#7fb0e6]' : ''}`}>
                    <div className="pb-4 border-b border-[#eef2f7] flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] text-[#45464d]">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#dde6ff] text-[11px] leading-[18px] font-bold text-[#0b1c30]">{state}</span>
                      <span className={isNext ? 'text-[#0058be]' : ''}>{subject}</span>
                      <span aria-hidden="true" className="w-1 h-1 rounded-full bg-[#c6c6cd]" />
                      <span className="text-[#64748b]">{topic}</span>
                      <span className="sm:ml-auto flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> <strong className="font-semibold text-[#0b1c30]">{time}</strong> (45 min)</span>
                    </div>
                    <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <span className="w-10 h-10 rounded-full bg-[#eff4ff] text-[#0058be] flex items-center justify-center shrink-0"><Icon className="w-5 h-5" /></span>
                        <div>
                          <h3 className="text-[16px] md:text-[17px] leading-6 font-medium">{subject} · {topic}</h3>
                          <p className="text-[13px] leading-5 text-[#45464d]">{detail}</p>
                        </div>
                      </div>
                      {isNext ? (
                        <button type="button" onClick={nav.onNavigatePractice} className="h-12 px-8 rounded-xl bg-[#0062cc] hover:bg-[#0054b0] text-white text-[15px] font-semibold cursor-pointer">Start session</button>
                      ) : (
                        <button type="button" onClick={nav.onNavigatePractice} className="h-12 px-5 rounded-full bg-[#dfeaff] hover:bg-[#cfe0ff] text-[14px] font-medium flex items-center justify-center gap-2 cursor-pointer">Preview <Eye className="w-4 h-4 text-[#45464d]" /></button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-8 flex items-center justify-between gap-2">
              <h2 className="text-[20px] leading-7 font-semibold">Upcoming week</h2>
              <button type="button" onClick={nav.onNavigateStudySchedule} className="flex items-center gap-1.5 text-[14px] text-[#0058be] cursor-pointer">View calendar <ChevronRight className="w-3.5 h-3.5" /></button>
            </div>
            <ul className={`${CARD} mt-4 divide-y divide-[#e8eef6]`}>
              {WEEK.map((s, i) => (
                <li key={s.date} className="px-4 md:px-5 py-5 flex items-center gap-3 md:gap-4">
                  <span className={`w-12 h-[52px] rounded-2xl flex flex-col items-center justify-center shrink-0 ${i === 0 ? 'bg-[#0062cc] text-white' : 'bg-[#f1f6fb]'}`}>
                    <span className="text-[10px] leading-4">{s.day}</span><span className="text-[17px] leading-5 font-medium">{s.date}</span>
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className={`px-2 py-0.5 rounded-full text-[11px] leading-4 font-medium ${s.tag}`}>{s.subject}</span>
                      <h3 className="text-[16px] md:text-[17px] leading-6 font-medium">{s.title}</h3>
                    </div>
                    <p className="mt-0.5 text-[13px] leading-5 text-[#64748b]">{s.text}</p>
                  </div>
                  <p className="text-right text-[11px] leading-4 text-[#45464d] font-medium whitespace-nowrap"><strong className="block text-[13px] font-semibold text-[#0b1c30]">{s.time}</strong>2 × 45 min</p>
                  <button type="button" onClick={nav.onNavigateStudySchedule} aria-label={`Edit ${s.title} in study schedule`} className="p-1 md:mx-3 text-[#45464d] cursor-pointer"><MoreVertical className="w-5 h-5" /></button>
                </li>
              ))}
            </ul>
          </div>

          <aside className="min-w-0 space-y-6">
            <section className={`${CARD} p-6`}>
              <div className="pb-3.5 border-b border-[#eef2f7] flex items-center justify-between">
                <h2 className="text-[17px] leading-6 font-semibold">Subjects &amp; topics</h2>
                <button type="button" onClick={nav.onNavigateCourses} className="flex items-center gap-1 text-[14px] text-[#0058be] cursor-pointer">See details <ChevronRight className="w-3 h-3" /></button>
              </div>
              <ul className="mt-4 space-y-5">
                {SUBJECTS.map(([name, topics, progress, accuracy]) => (
                  <li key={name}>
                    <p className="flex justify-between gap-2 text-[14px] leading-5"><span>{name}</span><strong className="text-[12px] font-semibold text-[#0058be]">{progress}% progress</strong></p>
                    <p className="mt-1 mb-1.5 flex justify-between gap-2 text-[13px] leading-5"><span className="text-[#64748b]">{topics}</span><span className="text-[#334155]">{accuracy}% quiz accuracy</span></p>
                    <ProgressBar value={progress} label={`${name} progress`} />
                  </li>
                ))}
              </ul>
            </section>

            <section className={`${CARD} p-6`}>
              <h2 className="text-[17px] leading-6 font-semibold">Plan settings</h2>
              <button type="button" onClick={nav.onNavigateStudySchedule} className="mt-4 w-full h-[52px] rounded-full border border-[#c6c6cd] text-[14px] font-medium text-[#0058be] flex items-center justify-center gap-2 hover:bg-[#eff4ff] cursor-pointer"><CalendarCog className="w-4 h-4" /> Adjust study plan</button>
              <button type="button" onClick={() => setPaused(!paused)} className="mt-3 w-full h-[52px] rounded-full bg-[#eff4ff] hover:bg-[#e2ebff] text-[14px] font-medium text-[#45464d] flex items-center justify-center gap-2 cursor-pointer">
                {paused ? <CirclePlay className="w-4 h-4" /> : <CirclePause className="w-4 h-4" />} {paused ? 'Resume plan' : 'Pause plan'}
              </button>
              <p className="mt-4 text-center text-[13px] leading-5 text-[#64748b]">Pausing keeps your progress and future schedule.</p>
            </section>

            <section className="border border-[#d3e3f8] bg-[#eff6ff] p-5 flex gap-3">
              <Lightbulb className="mt-1.5 w-[18px] h-[18px] text-[#0058be] shrink-0" />
              <div>
                <h2 className="text-[13px] leading-5 font-medium">NCLEX-RN Test Readiness</h2>
                <p className="mt-0.5 text-[13px] leading-[18px] text-[#45464d]">Completing today’s 2 scheduled sessions keeps your target pace on track for 12 Oct.</p>
              </div>
            </section>
          </aside>
        </div>
      </main>
    </StudentPageShell>
  );
}
