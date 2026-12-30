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

// Compact type scale, in line with the other Student Board pages: 24 title, 18 section,
// 14 card heading, 13 body, 12 supporting and caption, 10 label.
const SECTION_TITLE = 'text-[17px] leading-6 md:text-[18px] font-bold tracking-[-0.01em]';
const BODY = 'text-[13px] leading-5';
const SMALL = 'text-[12px] leading-[17px]';
const CAPTION = 'text-[12px] leading-4';
const LABEL = 'text-[10px] leading-4 font-bold tracking-[0.04em]';
const PILL = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] leading-4 font-semibold whitespace-nowrap';
const BUTTON = 'w-full h-10 rounded-full text-[13px] leading-5 font-semibold transition cursor-pointer';
// Plus Jakarta Sans has a narrow space; this keeps small text from running together.
const WORD_GAP = '[word-spacing:1.25px] [&_button]:[word-spacing:1.25px]';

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
      <div className={`bg-[#eff4ff] md:mt-3 ${WORD_GAP}`}>
        <div className={`${CONTAINER} min-h-10 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5`}>
          <nav aria-label="Breadcrumb" className={`flex items-center gap-x-1.5 max-w-full min-w-0 whitespace-nowrap ${CAPTION} text-[#45464d]`}>
            <button type="button" onClick={nav.onNavigateCourses} className="hover:text-[#0058be] cursor-pointer">Courses</button>
            <span aria-hidden="true">›</span>
            <span>Med-Surgical Nursing</span>
            <span aria-hidden="true">›</span>
            <span aria-current="page" className="min-w-0 truncate font-semibold text-[#0b1c30]">Advanced Med-Surgical Nursing</span>
          </nav>
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#dfeaff] text-[#0058be] whitespace-nowrap ${LABEL}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#0058be]" />
            COURSE PREVIEW
          </span>
        </div>
      </div>

      <main className={WORD_GAP}>
        <div className={`${CONTAINER} pt-5 pb-8 lg:pb-0 grid lg:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)] gap-6 items-start`}>
          <section className="min-w-0">
            <h1 className="text-[22px] leading-7 md:text-[24px] md:leading-8 font-bold tracking-[-0.02em] text-balance">
              Advanced <span className="whitespace-nowrap">Med-Surgical</span> Nursing
            </h1>
            <p className="mt-1.5 text-[13px] md:text-[14px] leading-[21px] text-[#45464d] text-pretty">
              Master complex critical care bedside decision-making, acute hemodynamic stability, and
              progressive med-surg clinical pathways tailored for top-percentile NCLEX-RN performance.
            </p>
            <ul className="mt-2 flex flex-wrap gap-x-3 sm:gap-x-4 gap-y-1 text-[12px] leading-5 text-[#45464d]">
              {[[BookOpen, '24 chapters'], [Clock, '40 hours total'], [BarChart3, 'All clinical levels']].map(([Icon, text]) => (
                <li key={text} className="flex items-center gap-1.5 whitespace-nowrap">
                  <Icon className="w-3.5 h-3.5 text-[#0058be] shrink-0" /> {text}
                </li>
              ))}
            </ul>
            <img
              src={heroImage}
              alt="Two nurses reviewing a patient's care at an ICU bedside"
              className="mt-4 w-full aspect-[2/1] max-h-[300px] object-cover rounded-2xl shadow-sm"
            />
          </section>

          <section aria-label="Course enrollment" className="bg-white rounded-2xl shadow-[0_1px_4px_rgba(11,28,48,0.10)] p-5 min-w-0">
            <p className={`${LABEL} text-[#45464d]`}>COURSE ENROLLMENT</p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <span className="flex items-baseline gap-2">
                <span className="text-[22px] leading-8 font-bold tracking-[-0.02em]">₹12,499</span>
                <del className={`${SMALL} text-[#76777d]`}>₹24,999</del>
              </span>
              <span className={`${PILL} bg-[#e6f6ff] text-[#0068b8]`}>One-time payment</span>
            </div>
            <p className="mt-1 text-[12px] leading-[17px] text-[#45464d] text-pretty">
              Or split into 6 flexible installments of ₹2,150/mo with zero interest.
            </p>
            <button
              ref={enrollButtonRef}
              type="button"
              onClick={onEnroll}
              className={`mt-3.5 ${BUTTON} bg-[#0058be] hover:bg-[#004ca6] text-white flex items-center justify-center gap-2`}
            >
              Enroll in this course <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onExploreSyllabus}
              className={`mt-2.5 ${BUTTON} border border-[#0058be] text-[#0058be] hover:bg-[#eff4ff]`}
            >
              Explore the syllabus
            </button>
            <h2 className="mt-4 text-[12px] leading-4 font-bold">THIS CERTIFICATION PACKAGE INCLUDES:</h2>
            <ul className="mt-2.5 space-y-2">
              {INCLUDES.map(([Icon, strong, text]) => (
                <li key={text} className={`flex gap-2.5 ${SMALL} text-[#45464d]`}>
                  <span className="w-5 h-5 rounded-full bg-[#dfeaff] text-[#0058be] flex items-center justify-center shrink-0">
                    <Icon className="w-3 h-3" />
                  </span>
                  <span className="min-w-0">{strong && <strong className="font-semibold text-[#0b1c30]">{strong}</strong>}{text}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className={`bg-[#eff4ff] -mb-28 md:-mb-12 pb-28 ${showStickyBar ? 'md:pb-28' : 'md:pb-7'}`}>
          <div className={`${CONTAINER} pt-6`}>
            <p className={`${LABEL} text-[#0058be]`}>CURRICULUM OUTCOMES</p>
            <h2 className={`mt-0.5 ${SECTION_TITLE}`}>What you’ll learn</h2>
            <div className="mt-3 grid md:grid-cols-3 gap-3 lg:gap-5">
              {OUTCOMES.map(([Icon, title]) => (
                <article key={title} className="flex flex-col bg-white rounded-2xl p-4 shadow-[0_1px_2px_rgba(11,28,48,0.05)]">
                  <span className="w-8 h-8 rounded-full bg-[#e5eeff] text-[#0058be] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </span>
                  <h3 className="mt-2 mb-1 text-[14px] leading-5 font-bold tracking-[-0.01em] text-balance">
                    {/* Wrap between words only, never inside "question-by-question". */}
                    {title.split(' ').map((word, i) => (
                      <React.Fragment key={word}>{i > 0 && ' '}<span className="whitespace-nowrap">{word}</span></React.Fragment>
                    ))}
                  </h3>
                  <p className="mt-auto text-[12px] leading-[17px] text-[#45464d]">Included in your course</p>
                </article>
              ))}
            </div>

            <section aria-label="Your instructor" className="mt-5 lg:mt-6 bg-white rounded-2xl p-4 md:p-5 shadow-[0_1px_2px_rgba(11,28,48,0.05)]">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <span className="w-14 h-14 md:w-[72px] md:h-[72px] rounded-full bg-[#f59e0b] text-white text-[18px] md:text-[22px] font-bold flex items-center justify-center shrink-0">SC</span>
                <div className="min-w-0">
                  <h2 className={SECTION_TITLE}>Dr. Sarah Chen</h2>
                  <p className={`${BODY} font-semibold text-[#0058be]`}>RN, MSN · Clinical educator</p>
                  <p className={`mt-1 ${BODY} text-[#45464d] text-pretty`}>
                    Dr. Chen leads this course with clear explanations, real-world examples, and
                    step-by-step practice that helps students build confidence quickly.
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {['Clinical Expert', 'NCLEX Prep Director', 'Patient-Centered Care'].map((tag) => (
                      <li key={tag} className={`${PILL} bg-[#dfeaff]`}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mt-3 sm:ml-[72px] md:ml-[88px] flex items-center gap-1.5 text-[12px] leading-5 text-[#45464d]">
                <Star className="w-4 h-4 shrink-0 fill-[#f59e0b] text-[#f59e0b]" />
                <strong className="text-[14px] font-bold text-[#0b1c30]">4.9</strong>
                (1,840 verified candidate evaluations)
              </p>
            </section>
          </div>
        </div>
      </main>

      {showStickyBar && (
        <aside
          aria-label="Quick enroll"
          className={`${WORD_GAP} hidden md:flex fixed z-30 bottom-6 left-1/2 -translate-x-1/2 w-[min(760px,calc(100vw-64px))] items-center gap-3 rounded-full bg-white/95 backdrop-blur shadow-[0_8px_30px_rgba(11,28,48,0.18)] px-4 py-2`}
        >
          <img src={heroImage} alt="" className="w-9 h-9 rounded-full object-cover" />
          <div>
            <p className="text-[13px] leading-5 font-bold">Advanced Med-Surgical Nursing</p>
            <p className={`${CAPTION} text-[#45464d]`}>24 chapters • Lifetime access</p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-[14px] leading-5 font-bold">₹12,499</p>
            <p className={`${CAPTION} font-medium text-[#0058be]`}>One-time payment</p>
          </div>
          <button type="button" onClick={onEnroll} className="h-9 px-5 rounded-full bg-[#0058be] hover:bg-[#004ca6] text-white text-[13px] leading-5 font-semibold whitespace-nowrap flex items-center gap-1.5 cursor-pointer">
            Enroll Now <ArrowRight className="w-4 h-4" />
          </button>
        </aside>
      )}
    </StudentPageShell>
  );
}
