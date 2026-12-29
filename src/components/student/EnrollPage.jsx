import React, { useEffect, useRef, useState } from 'react';
import {
  Activity, ArrowRight, Award, BarChart3, BookOpen, Check, Clock, FileText,
  ListChecks, MonitorSmartphone, SquareStack, Star, Video,
} from 'lucide-react';
import heroImage from '../../assets/enroll-med-surg-hero.jpg';
import StudentPageShell, { CONTAINER } from './StudentPageShell';

const INCLUDES = [
  [Video, '24 high-yield clinical modules', ' with 40+ hours of micro-modular video lectures'],
  [SquareStack, '150+ NCLEX-RN NextGen questions', ' with rationale walkthroughs and distracter breakdowns'],
  [FileText, '', 'Downloadable ICU cheat sheets, electrolyte balances, and bedside drip calculation sheets'],
  [MonitorSmartphone, '', 'Unlimited lifetime access across Desktop, Tablet, and Canopedia Mobile Companion'],
  [Award, '', 'Verifiable Continuing Education Units (CEU) & Accredited Certificate of Completion'],
];

const OUTCOMES = [
  [Check, 'Apply clinical judgment with confidence'],
  [Activity, 'Review nursing fundamentals & critical pathophysiology'],
  [ListChecks, 'Practice with question-by-question explanations'],
];

export default function EnrollPage({ nav, onEnroll, onExploreSyllabus }) {
  const enrollButtonRef = useRef(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  // The Figma quick-conversion bar appears once the main button scrolls off the top.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setShowStickyBar(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(enrollButtonRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <StudentPageShell activeNav="Learn" nav={nav}>
      <div className="bg-[#eff4ff] md:mt-2">
        <div className={`${CONTAINER} min-h-10 py-2 flex flex-wrap items-center justify-between gap-2`}>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-1.5 text-[13px] text-[#45464d]">
            <button type="button" onClick={nav.onNavigateCourses} className="hover:text-[#0058be] cursor-pointer">Courses</button>
            <span aria-hidden="true">›</span>
            <span>Med-Surgical Nursing</span>
            <span aria-hidden="true">›</span>
            <span aria-current="page" className="font-semibold text-[#0b1c30]">Advanced Med-Surgical Nursing</span>
          </nav>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dfeaff] text-[#0058be] text-[11px] font-bold tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0058be]" />
            COURSE PREVIEW
          </span>
        </div>
      </div>

      <main>
        <div className={`${CONTAINER} pt-6 md:pt-7 pb-8 lg:pb-0 grid lg:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)] gap-6 items-start`}>
          <section>
            <h1 className="text-[28px] md:text-[36px] leading-[1.25] font-bold tracking-[-0.02em]">
              Advanced Med-Surgical Nursing
            </h1>
            <p className="mt-2 text-[15px] md:text-[16px] leading-6 text-[#45464d]">
              Master complex critical care bedside decision-making, acute hemodynamic stability, and
              progressive med-surg clinical pathways tailored for top-percentile NCLEX-RN performance.
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-[#45464d]">
              {[[BookOpen, '24 chapters'], [Clock, '40 hours total'], [BarChart3, 'All clinical levels']].map(([Icon, text]) => (
                <li key={text} className="flex items-center gap-1.5">
                  <Icon className="w-4 h-4 text-[#0058be]" /> {text}
                </li>
              ))}
            </ul>
            <img
              src={heroImage}
              alt="Two nurses reviewing a patient's care at an ICU bedside"
              className="mt-4 w-full aspect-[2/1] object-cover rounded-2xl shadow-sm"
            />
          </section>

          <section aria-label="Course enrollment" className="bg-white rounded-2xl shadow-[0_1px_4px_rgba(11,28,48,0.10)] p-5">
            <p className="mt-1 text-[12px] font-medium tracking-wide text-[#45464d]">COURSE ENROLLMENT</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-[34px] md:text-[36px] leading-[46px] font-bold tracking-[-0.02em]">₹12,499</span>
              <del className="text-[14px] text-[#76777d]">₹24,999</del>
              <span className="ml-auto px-3 py-1 rounded-full bg-[#e6f6ff] text-[#0068b8] text-[11px] font-semibold">One-time payment</span>
            </div>
            <p className="mt-1.5 text-[12px] leading-5 text-[#45464d]">
              Or split into 6 flexible installments of ₹2,150/mo with zero interest.
            </p>
            <button
              ref={enrollButtonRef}
              type="button"
              onClick={onEnroll}
              className="mt-4 w-full h-11 rounded-full bg-[#0058be] hover:bg-[#004ca6] text-white text-[14px] font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
            >
              Enroll in this course <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onExploreSyllabus}
              className="mt-5 w-full h-11 rounded-full border border-[#0058be] text-[#0058be] hover:bg-[#eff4ff] text-[14px] font-semibold transition cursor-pointer"
            >
              Explore the syllabus
            </button>
            <h2 className="mt-5 text-[14px] font-semibold">THIS CERTIFICATION PACKAGE INCLUDES:</h2>
            <ul className="mt-3 space-y-3">
              {INCLUDES.map(([Icon, strong, text]) => (
                <li key={text} className="flex gap-2.5 text-[12.5px] leading-[18px] text-[#45464d]">
                  <span className="mt-0.5 w-[18px] h-[18px] rounded-full bg-[#dfeaff] text-[#0058be] flex items-center justify-center shrink-0">
                    <Icon className="w-3 h-3" />
                  </span>
                  <span>{strong && <strong className="font-semibold text-[#0b1c30]">{strong}</strong>}{text}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className={`bg-[#eff4ff] -mb-28 md:-mb-12 pb-28 ${showStickyBar ? 'md:pb-28' : 'md:pb-7'}`}>
          <div className={`${CONTAINER} pt-8`}>
            <p className="text-[11px] font-bold tracking-[0.08em] text-[#0058be]">CURRICULUM OUTCOMES</p>
            <h2 className="mt-1 text-[24px] md:text-[28px] leading-9 font-bold tracking-[-0.02em]">What you’ll learn</h2>
            <div className="mt-4 grid md:grid-cols-3 gap-4 lg:gap-6">
              {OUTCOMES.map(([Icon, title]) => (
                <article key={title} className="bg-white rounded-2xl p-5 shadow-[0_1px_2px_rgba(11,28,48,0.05)]">
                  <span className="w-10 h-10 rounded-full bg-[#e5eeff] text-[#0058be] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="mt-2 text-[16px] leading-6 font-semibold">{title}</h3>
                  <p className="mt-2 text-[14px] text-[#45464d]">Included in your course</p>
                </article>
              ))}
            </div>

            <section aria-label="Your instructor" className="mt-8 lg:mt-14 bg-white rounded-2xl p-5 md:p-7 shadow-[0_1px_2px_rgba(11,28,48,0.05)]">
              <div className="flex flex-col sm:flex-row gap-5">
                <span className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-[#f59e0b] text-white text-[28px] md:text-[36px] font-bold flex items-center justify-center shrink-0">SC</span>
                <div>
                  <h2 className="text-[24px] md:text-[28px] leading-9 font-semibold tracking-[-0.01em]">Dr. Sarah Chen</h2>
                  <p className="text-[16px] font-medium text-[#0058be]">RN, MSN · Clinical educator</p>
                  <p className="mt-1.5 text-[14px] leading-6 text-[#45464d]">
                    Dr. Chen leads this course with clear explanations, real-world examples, and
                    step-by-step practice that helps students build confidence quickly.
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {['Clinical Expert', 'NCLEX Prep Director', 'Patient-Centered Care'].map((tag) => (
                      <li key={tag} className="px-3 py-1 rounded-full bg-[#dfeaff] text-[11px] font-semibold">{tag}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mt-4 md:ml-3 flex flex-wrap items-center gap-1.5 text-[13px] text-[#45464d]">
                <Star className="w-4 h-4 fill-[#f59e0b] text-[#f59e0b]" />
                <strong className="text-[16px] font-semibold text-[#0b1c30]">4.9</strong>
                (1,840 verified candidate evaluations)
              </p>
            </section>
          </div>
        </div>
      </main>

      {showStickyBar && (
        <aside
          aria-label="Quick enroll"
          className="hidden md:flex fixed z-30 bottom-6 left-1/2 -translate-x-1/2 w-[min(920px,calc(100vw-64px))] items-center gap-3 rounded-full bg-white/95 backdrop-blur shadow-[0_8px_30px_rgba(11,28,48,0.18)] px-5 py-3"
        >
          <img src={heroImage} alt="" className="w-10 h-10 rounded-full object-cover" />
          <div>
            <p className="text-[14px] font-semibold">Advanced Med-Surgical Nursing</p>
            <p className="text-[12px] text-[#45464d]">24 chapters • Lifetime access</p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-[16px] font-bold">₹12,499</p>
            <p className="text-[11px] font-medium text-[#0058be]">One-time payment</p>
          </div>
          <button type="button" onClick={onEnroll} className="h-9 px-5 rounded-full bg-[#0058be] hover:bg-[#004ca6] text-white text-[13px] font-semibold flex items-center gap-1.5 cursor-pointer">
            Enroll Now <ArrowRight className="w-4 h-4" />
          </button>
        </aside>
      )}
    </StudentPageShell>
  );
}
