import React, { useState } from 'react';
import {
  ArrowRight, BadgeCheck, BookOpen, CalendarCheck, CalendarClock, CircleAlert, CircleCheck,
  CirclePlay, ClipboardCheck, ClipboardList, Clock3, Download, FileQuestion, Flame, FlaskConical,
  Headphones, HeartPulse, ListChecks, TrendingUp, Video,
} from 'lucide-react';
import lessonPhoto from '../../assets/home-active-lesson.jpg';
import instructorPhoto from '../../assets/instructor-sarah-chen.jpg';
import StudentPageShell, { CONTAINER, ProgressBar, useNotice } from './StudentPageShell';
import { CARD, LABEL, PAGE_TITLE, PANEL_TITLE, SECTION_TITLE, WORD_GAP } from './lessonData';

const ACTIVITY = [
  [Video, 'Video lessons', 8, 12],
  [Headphones, 'Audibles', 5, 8],
  [BookOpen, 'Readables', 11, 15],
  [ClipboardList, 'Tests', 3, 5],
  [ListChecks, 'Assessments', 2, 4],
];

const GUIDES = [
  [HeartPulse, 'Cardiac Arrhythmias Sheet', 'PDF Cheatsheet • 4 pages'],
  [FlaskConical, 'Normal Lab Values Reference', 'Electrolytes, ABGs & CBC'],
  [CircleAlert, 'Delegation & Triage Matrix', 'RN vs LPN vs UAP rules'],
];

const LINK = 'inline-flex items-center gap-1 text-[12px] font-semibold text-[#0062cc] hover:text-[#004a9c] whitespace-nowrap cursor-pointer';
const CHIP = 'h-8 px-3 rounded-full border border-[#e1eaf5] bg-white flex items-center gap-1.5 text-[12px] font-semibold whitespace-nowrap';
const ICON_CIRCLE = 'rounded-full bg-[#dce9ff] text-[#0058be] flex items-center justify-center shrink-0';

function SectionHeading({ title, action, onAction }) {
  return (
    <div className="mb-2.5 flex items-center justify-between gap-3">
      <h2 className={SECTION_TITLE}>{title}</h2>
      <button type="button" onClick={onAction} className={LINK}>{action} <ArrowRight className="w-3.5 h-3.5" /></button>
    </div>
  );
}

/** Home page for students who have enrolled in a course. New students see StudentDashboard. */
export default function EnrolledDashboard({ nav, hasExamResult, onOpenCourse, onOpenActivity, onOpenGuides, onOpenTutorials, onOpenResults, onReviewAnswers }) {
  const [reserved, setReserved] = useState(false);
  const [notice, showNotice] = useNotice();

  const openExam = (open) => {
    if (hasExamResult) open();
    else showNotice('Detailed results for this sample exam aren’t available yet.');
  };

  const toggleSeat = () => {
    showNotice(reserved ? 'Your seat has been released.' : 'Your seat is reserved for tomorrow at 7:00 PM EST.');
    setReserved(!reserved);
  };

  return (
    <StudentPageShell activeNav="Home" nav={nav} notice={notice}>
      <main className={`${CONTAINER} ${WORD_GAP} pt-4`}>
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
          <div>
            <p className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#dce9ff] text-[#0058be] ${LABEL}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#0058be]" /> NCLEX-RN PREP • FALL 2025 COHORT
            </p>
            <h1 className={`mt-1 ${PAGE_TITLE}`}>Welcome back, <span className="text-[#0058be]">Ananya.</span></h1>
            <p className="text-[13px] leading-5 text-[#64748b]">You’re building real momentum. Pick up where you left off.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className={CHIP}><Flame className="w-3.5 h-3.5 text-[#dc2626]" /> 12-Day Streak <span className="text-[11px] font-normal text-[#64748b]">(Personal Best)</span></span>
            <span className={CHIP}><CalendarClock className="w-3.5 h-3.5 text-[#0058be]" /> Exam in 24 Days</span>
          </div>
        </div>

        <div className="mt-5 grid lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)] gap-5 items-start">
          <div className="min-w-0 space-y-6">
            <section aria-label="Continue learning">
              <SectionHeading title="Continue learning" action="View course" onAction={onOpenCourse} />
              <div className="rounded-2xl border border-[#dbe7fb] bg-gradient-to-br from-[#f1f6ff] to-[#e4ecff] p-4 flex flex-col sm:flex-row sm:items-center gap-4 md:gap-5">
                {/* The "Active lesson" badge is part of the photo. */}
                <img src={lessonPhoto} alt="Active lesson: nurse examining a smiling baby with a stethoscope" className="w-full sm:w-[210px] aspect-[544/424] object-cover rounded-xl shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] leading-4 text-[#475569]"><span className="font-bold tracking-[0.04em] text-[#0062cc]">IN PROGRESS</span> • Cardiovascular &amp; Perfusion</p>
                  <h3 className="mt-0.5 text-[20px] leading-7 font-bold tracking-[-0.02em]">NCLEX-RN essentials</h3>
                  <p className="mt-0.5 flex items-start gap-1.5 text-[13px] leading-[18px]">
                    <CirclePlay className="mt-px w-4 h-4 text-[#0062cc] shrink-0" />
                    <span><span className="text-[#64748b]">Next:</span> <span className="font-semibold">Cardiac rhythm basics &amp; telemetry</span></span>
                  </p>
                  <p className="mt-3 mb-1.5 flex justify-between text-[12px] leading-4"><span className="text-[#64748b]">Course progress</span><strong className="text-[#0058be]">68%</strong></p>
                  <ProgressBar value={68} label="Course progress" className="h-1.5 !bg-[#d5e4fb]" barClass="bg-[#0070f3]" />
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-[12px] text-[#475569]"><BookOpen className="w-3.5 h-3.5" /> 16 of 24 chapters completed</span>
                    <button type="button" onClick={onOpenCourse} className="h-9 px-5 rounded-full bg-white hover:bg-[#f3f8ff] shadow-[0_2px_8px_rgba(11,28,48,0.08)] text-[13px] font-semibold text-[#0058be] flex items-center gap-1.5 cursor-pointer">Continue <ArrowRight className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              </div>
            </section>

            <section aria-label="Your progress">
              <SectionHeading title="Your progress" action="View activity" onAction={onOpenActivity} />
              <div className="grid sm:grid-cols-2 gap-3">
                <div className={`${CARD} p-4`}>
                  <div className="flex items-start justify-between gap-2">
                    <p><strong className="block text-[24px] leading-8 font-bold tracking-[-0.02em]">64%</strong><span className="text-[12px] leading-4 text-[#64748b]">Overall readiness progress</span></p>
                    <span className={`${ICON_CIRCLE} w-9 h-9`}><CircleCheck className="w-[18px] h-[18px]" /></span>
                  </div>
                  <p className="mt-3 flex items-center gap-1.5 text-[11px] leading-4 font-semibold text-[#0058be]"><TrendingUp className="w-3.5 h-3.5" /> +6% increase this week</p>
                </div>
                <div className={`${CARD} p-4`}>
                  <div className="flex items-start justify-between gap-2">
                    <p><strong className="block text-[24px] leading-8 font-bold tracking-[-0.02em]">12 days</strong><span className="text-[12px] leading-4 text-[#64748b]">Active study streak</span></p>
                    <span className="w-9 h-9 rounded-full bg-[#fee2e2] text-[#dc2626] flex items-center justify-center shrink-0"><Flame className="w-[18px] h-[18px]" /></span>
                  </div>
                  <p className="mt-3 flex items-center gap-1.5 text-[11px] leading-4 font-semibold text-[#475569]"><BadgeCheck className="w-3.5 h-3.5 text-[#0058be]" /> Goal: Reach 14 days for Mastery Badge</p>
                </div>
              </div>
              <ul className="mt-3 grid grid-cols-2 sm:grid-cols-5 gap-3">
                {ACTIVITY.map(([Icon, label, done, total]) => (
                  <li key={label} className={`${CARD} p-3`}>
                    <p className="flex items-center justify-between gap-2">
                      <span className={`${ICON_CIRCLE} w-8 h-8`}><Icon className="w-4 h-4" /></span>
                      <strong className="text-[13px] text-[#0058be]">{done}/{total}</strong>
                    </p>
                    <p className="mt-3 mb-1.5 text-[12px] leading-4 font-semibold">{label}</p>
                    <ProgressBar value={Math.round((done / total) * 100)} label={`${label}: ${done} of ${total}`} className="h-1" />
                  </li>
                ))}
              </ul>
            </section>

            <section aria-label="Recent exam">
              <SectionHeading title="Recent exam" action="View results" onAction={() => openExam(onOpenResults)} />
              <div className={`${CARD} p-4`}>
                <div className="flex items-center gap-3">
                  <span className={`${ICON_CIRCLE} w-9 h-9`}><ClipboardCheck className="w-[18px] h-[18px]" /></span>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[14px] leading-5 font-semibold">NCLEX readiness exam</h3>
                    <p className="text-[12px] leading-4 text-[#64748b]">2 Oct • 85 questions • 1 hr 34 min</p>
                  </div>
                  <span className={`self-start px-2 py-0.5 rounded-full bg-[#d1fae5] text-[#047857] ${LABEL}`}>DONE</span>
                </div>
                <div className="mt-3 rounded-2xl bg-[#eff4ff] px-4 py-3 flex items-center gap-5">
                  <p><strong className="block text-[20px] leading-6 font-bold">78%</strong><span className="text-[11px] leading-4 text-[#64748b]">Score</span></p>
                  <p><strong className="block text-[15px] leading-6 font-semibold text-[#047857]">High readiness</strong><span className="block text-[12px] leading-4 text-[#64748b]">Strongest area: Pharmacology</span></p>
                </div>
                <button type="button" onClick={() => openExam(onReviewAnswers)} className="mt-3 w-full min-h-10 px-4 py-2 rounded-full bg-[#dce9ff] hover:bg-[#cbdfff] text-[13px] leading-[18px] font-semibold text-[#0058be] text-left flex items-center gap-2 cursor-pointer">
                  <FileQuestion className="w-4 h-4 shrink-0" />
                  <span className="flex-1">Review 7 incorrect answers with NGN rationales</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </section>
          </div>

          <div className="min-w-0 space-y-4">
            <section aria-label="Next live class" className={`${CARD} p-4`}>
              <p className="flex items-center justify-between gap-2">
                <span className={`px-2.5 py-0.5 rounded-full bg-[#dce9ff] text-[#0058be] ${LABEL}`}>NEXT LIVE CLASS</span>
                <span className="text-[12px] font-medium text-[#475569]">Tomorrow</span>
              </p>
              <h2 className="mt-2.5 text-[15px] leading-[21px] font-semibold">NGN Clinical Judgement: Pediatric Dehydration &amp; Fluid Resuscitation</h2>
              <p className="mt-1.5 flex items-center gap-1.5 text-[12px] leading-4 text-[#64748b]"><Clock3 className="w-3.5 h-3.5 text-[#0058be]" /> 7:00 PM – 8:30 PM EST</p>
              <div className="mt-3 flex items-center gap-2.5">
                <img src={instructorPhoto} alt="" className="w-9 h-9 rounded-full object-cover ring-2 ring-[#dce9ff]" />
                <p className="text-[12px] leading-4"><strong className="block text-[13px] leading-[18px] font-semibold">Dr. Sarah Chen, DNP, RN</strong><span className="text-[#64748b]">Lead NCLEX Simulation Director</span></p>
              </div>
              <button type="button" aria-pressed={reserved} onClick={toggleSeat} className={`mt-3.5 w-full h-9 rounded-full text-[13px] font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${reserved ? 'bg-[#d1fae5] hover:bg-[#bbf3d9] text-[#047857]' : 'bg-[#0058be] hover:bg-[#004a9c] text-white'}`}>
                {reserved ? <CircleCheck className="w-4 h-4" /> : <CalendarCheck className="w-4 h-4" />}
                {reserved ? 'Seat reserved' : 'Reserve Seat (Free)'}
              </button>
            </section>

            <section aria-label="High-yield guides" className={`${CARD} p-4`}>
              <div className="flex items-center justify-between gap-2">
                <h2 className={PANEL_TITLE}>High-Yield Guides</h2>
                <button type="button" onClick={onOpenGuides} className={LINK}>See all</button>
              </div>
              <ul className="mt-2 space-y-1">
                {GUIDES.map(([Icon, title, meta]) => (
                  <li key={title} className="py-1.5 flex items-center gap-2.5">
                    <span className={`${ICON_CIRCLE} w-8 h-8`}><Icon className="w-4 h-4" /></span>
                    <p className="flex-1 min-w-0"><span className="block text-[13px] leading-[18px] font-semibold">{title}</span><span className="block text-[12px] leading-4 text-[#64748b]">{meta}</span></p>
                    <button type="button" aria-label={`Download ${title}`} onClick={() => showNotice(`${title} isn’t available to download yet.`)} className="w-8 h-8 rounded-lg hover:bg-[#eff5ff] text-[#475569] flex items-center justify-center cursor-pointer"><Download className="w-4 h-4" /></button>
                  </li>
                ))}
              </ul>
              <div className="mt-2 pt-2.5 border-t border-[#eef2f7]">
                <button type="button" onClick={onOpenTutorials} className={LINK}>Free Tutorials <ArrowRight className="w-3.5 h-3.5" /></button>
              </div>
            </section>
          </div>
        </div>
      </main>
    </StudentPageShell>
  );
}
