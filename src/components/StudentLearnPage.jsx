import React, { useState } from 'react';
import {
  Bell,
  Search,
  BookOpen,
  Headphones,
  Sparkles,
  Pill,
  Activity,
  Heart,
  Smile,
  BriefcaseMedical,
  ArrowRight,
  FileText,
  Bookmark,
  Star,
  Clock,
  Play,
} from 'lucide-react';
import canopediaWordmark from '../assets/canopedia-wordmark.png';
import userAvatar from '../assets/user-avatar.png';
import courseCard1 from '../assets/course-card-1.png';
import courseCard2 from '../assets/course-card-2.png';
import { MobileTopHeader, MobileBottomNav } from './MobileNavigation';

export default function StudentLearnPage({
  onNavigateHome,
  onNavigatePractice,
  onNavigateLiveClasses,
  onNavigateProfile,
  onSeeAllCourses,
  onStartAssessment,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTopicFilter, setActiveTopicFilter] = useState('All');

  const handleSeeAllCourses = () => {
    if (onSeeAllCourses) {
      onSeeAllCourses();
    } else {
      window.location.hash = '/all-courses';
    }
  };

  const navLinks = ['Home', 'Learn', 'Practice', 'Live Classes', 'Study Schedule'];
  const topicFilters = ['All', 'Clinical', 'Exam Prep', 'Pharmacology', 'Med-Surg'];

  const topics = [
    { id: 'fundamentals', title: 'Fundamentals', lessons: '42 lessons', icon: BookOpen, cat: 'Clinical' },
    { id: 'pharmacology', title: 'Pharmacology', lessons: '36 lessons', icon: Pill, cat: 'Pharmacology' },
    { id: 'critical-care', title: 'Critical care', lessons: '28 lessons', icon: Activity, cat: 'Clinical' },
    { id: 'maternal-health', title: 'Maternal health', lessons: '24 lessons', icon: Heart, cat: 'Exam Prep' },
    { id: 'pediatric-care', title: 'Pediatric care', lessons: '32 lessons', icon: Smile, cat: 'Exam Prep' },
    { id: 'med-surgical', title: 'Med-Surgical', lessons: '40 lessons', icon: BriefcaseMedical, cat: 'Med-Surg' },
  ];

  const filteredTopics = topics.filter(
    (t) => activeTopicFilter === 'All' || t.cat === activeTopicFilter
  );

  const inProgressItems = [
    {
      badge: 'READING · Lesson 09',
      tag: 'IN PROGRESS',
      title: 'ECG Interpretation: Ventricul...',
      meta: '8 min read left',
      icon: BookOpen,
    },
    {
      badge: 'AUDIO REVIEW · Lesson 05',
      tag: 'NEXT',
      title: 'Safe medication checks: Th...',
      meta: '12 min clinical audio podcast',
      icon: Headphones,
    },
    {
      badge: 'SPACED REPETITION · Daily Recall',
      tag: '',
      title: 'Pediatric Milestones & Vacc...',
      meta: '15 cards due today',
      icon: Sparkles,
    },
  ];

  const recommendedCourses = [
    {
      id: 'nclex-rn-essentials',
      badge: 'NCLEX-RN',
      chapters: '24 Chapters',
      instructor: 'Dr. Sarah Chen, 24 chapters',
      title: 'NCLEX-RN essentials',
      description:
        'Comprehensive review covering adult health, pediatric milestones, psychiatric health, and...',
      rating: '4.9',
      reviews: '(1.2k reviews)',
      image: courseCard1,
    },
    {
      id: 'nclex-rn-exam-prep',
      badge: 'NCLEX-RN',
      chapters: '35 Chapters',
      instructor: 'Dr. Omar Patel, 34 chapters',
      title: 'NCLEX-RN exam prep & CAT drills',
      description:
        'High-yield case simulations, bowtie question strategies, and matrix grid mastery designed to...',
      rating: '4.8',
      reviews: '(1.1k reviews)',
      image: courseCard2,
    },
  ];

  const helpfulResources = [
    { title: 'Clinical dosage guide', meta: 'Quick reference sheet · 6 min read', tag: 'PDF READY' },
    { title: 'NCLEX practice set: Adult Health', meta: '25 NextGen questions with clinical rationales', tag: 'QUIZ' },
    { title: 'Patient handoff essentials', meta: 'SBAR communication simulation · 9 min watch', tag: 'VIDEO' },
    { title: 'Electrolyte imbalance rapid recall', meta: 'Hyper/Hypokalemia ECG triggers · 4 min read', tag: 'REFERENCE' },
  ];

  const savedLearning = [
    { title: 'Fluid balance & IV titration cheat sheet', meta: 'Clinical Reference · Saved yesterday' },
    { title: 'Sepsis: early warning signs & qSOFA protocol', meta: 'Video Masterclass · 11 min watch' },
    { title: 'Arterial Blood Gas (ABG) rapid interpretation tool', meta: 'Interactive Tic-Tac-Toe diagnostic method' },
    { title: 'APGAR score mnemonic and bedside review', meta: 'Neonatal Assessment · Saved 3 days ago' },
  ];

  return (
    <div className="min-h-screen w-full bg-[#f5f8fb] md:bg-[#f8fafc] text-[#1e2733] font-sans selection:bg-[#006ee6] selection:text-white pb-28 md:pb-20">
      <MobileTopHeader onNavigateHome={onNavigateHome} onNavigateProfile={onNavigateProfile} />

      {/* Desktop Top Navbar */}
      <header className="hidden md:flex sticky top-0 z-40 w-full bg-white border-b border-[#eef2f6] px-4 sm:px-8 lg:px-12 py-3 items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center cursor-pointer" onClick={onNavigateHome}>
            <img src={canopediaWordmark} alt="Canopedia" className="h-5.5 w-auto object-contain" />
          </div>

          <nav className="hidden md:flex items-center gap-1.5 sm:gap-2">
            {navLinks.map((link) => {
              const isActive = link === 'Learn';
              return (
                <button
                  key={link}
                  type="button"
                  onClick={() => {
                    if (link === 'Home' && onNavigateHome) onNavigateHome();
                    if (link === 'Practice' && onNavigatePractice) onNavigatePractice();
                    if (link === 'Live Classes' && onNavigateLiveClasses) onNavigateLiveClasses();
                    if (link === 'Study Schedule') window.location.hash = '/study-schedule';
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#006ee6] text-white shadow-xs'
                      : 'text-[#475569] hover:text-[#0f172a] hover:bg-[#f1f5f9]'
                  }`}
                >
                  {link}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            className="relative p-2 rounded-full hover:bg-[#f1f5f9] text-[#475569] transition cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-4.5 h-4.5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#ef4444]" />
          </button>

          <div
            onClick={onNavigateProfile}
            className="flex items-center gap-2 pl-1 pr-1.5 py-1 rounded-full bg-[#f8fafc] border border-[#eef2f6] cursor-pointer hover:bg-[#f1f5f9] transition"
          >
            <img
              src={userAvatar}
              alt="Ananya"
              className="w-7 h-7 rounded-full object-cover border border-white"
            />
            <div className="hidden sm:flex flex-col text-left pr-1 leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="text-[12px] font-bold text-[#0f172a]">Ananya</span>
                <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded-sm bg-[#dbeafe] text-[#1d4ed8] tracking-wider">
                  PREMIUM
                </span>
              </div>
              <span className="text-[10px] text-[#64748b] font-medium">NCLEX-RN Prep</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full md:w-[92%] max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-6 pt-4 md:pt-6 space-y-7 text-left">
        {/* Header & Search */}
        <section className="space-y-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold text-[#006ee6] uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              <span>CLINICAL CURRICULUM HUB</span>
            </span>
            <h1 className="text-2xl sm:text-[30px] font-extrabold text-[#0f172a] tracking-tight">
              Learn
            </h1>
            <p className="text-xs sm:text-[13px] text-[#64748b]">
              Build clinical judgment and NCLEX confidence, one concept at a time.
            </p>
          </div>

          <div className="relative w-full">
            <Search className="w-4 h-4 text-[#94a3b8] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search courses, topics, resources"
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#e6eef8] text-xs sm:text-[13px] text-[#0f172a] placeholder:text-[#94a3b8] outline-hidden focus:border-[#006ee6] shadow-2xs"
            />
          </div>
        </section>

        {/* Hero Progress Card + In Progress List */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Hero Progress Card */}
          <div className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-[#eef6ff] via-[#f4f9ff] to-[#ffffff] border border-[#dceafe] p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-xs">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white text-[#006ee6] text-[10px] font-bold uppercase tracking-wider border border-[#dceafe]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#006ee6]" />
                IN PROGRESS
              </span>

              <div className="flex items-center gap-4">
                <img
                  src={courseCard1}
                  alt="NCLEX-RN essentials"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-white shadow-xs shrink-0"
                />
                <div className="space-y-1">
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#0f172a]">
                    NCLEX-RN essentials
                  </h2>
                  <p className="text-xs text-[#006ee6] font-medium flex items-center gap-1">
                    <Play className="w-3 h-3 fill-[#006ee6]" />
                    <span>Next: Cardiac rhythm basics & strip analysis</span>
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#475569] font-medium">
                    Course progress · 16 of 24 chapters
                  </span>
                  <span className="font-bold text-[#006ee6]">68%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#dbeafe] overflow-hidden">
                  <div className="h-full w-[68%] rounded-full bg-[#006ee6]" />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between flex-wrap gap-3 pt-1">
              <div className="flex items-center gap-3 text-[11px] text-[#64748b]">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> ~3h 40m remaining
                </span>
                <span>4 adaptive quizzes</span>
              </div>

              <button
                type="button"
                onClick={handleSeeAllCourses}
                className="px-5 py-2.5 rounded-full bg-[#006ee6] hover:bg-[#0058c9] text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs cursor-pointer transition"
              >
                <span>Continue Learning</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right In Progress List */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#0f172a]">In progress</h3>
              <button
                type="button"
                onClick={onSeeAllCourses}
                className="text-xs font-semibold text-[#006ee6] hover:underline cursor-pointer"
              >
                View all
              </button>
            </div>

            <div className="space-y-2.5">
              {inProgressItems.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={idx}
                    onClick={onSeeAllCourses}
                    className="rounded-2xl bg-white border border-[#e6eef8] p-3.5 flex items-center justify-between gap-3 hover:border-[#cbd5e1] cursor-pointer transition shadow-2xs"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-[#eef6ff] text-[#006ee6] flex items-center justify-center shrink-0">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[9.5px] font-bold text-[#64748b] uppercase">
                          <span>{item.badge}</span>
                          {item.tag && (
                            <span className="px-1.5 py-0.2 rounded-sm bg-[#eef6ff] text-[#006ee6]">
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-bold text-[#0f172a] truncate">{item.title}</p>
                        <p className="text-[10.5px] text-[#64748b]">{item.meta}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#94a3b8] shrink-0" />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Browse by topic */}
        <section className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#0f172a]">Browse by topic</h2>
              <p className="text-xs text-[#64748b]">
                Structured domains directly aligned with the NCSBN Client Needs Framework.
              </p>
            </div>
            <button
              type="button"
              onClick={onSeeAllCourses}
              className="text-xs font-semibold text-[#006ee6] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>View all 18 clinical topics</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {topicFilters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActiveTopicFilter(f)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition ${
                  activeTopicFilter === f
                    ? 'bg-[#006ee6] text-white shadow-xs'
                    : 'bg-white border border-[#e2e8f0] text-[#475569] hover:bg-[#f1f5f9]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {filteredTopics.map((topic) => {
              const IconComp = topic.icon;
              return (
                <div
                  key={topic.id}
                  onClick={onSeeAllCourses}
                  className="rounded-2xl bg-white border border-[#e6eef8] p-4 space-y-3 hover:border-[#006ee6]/40 cursor-pointer transition shadow-2xs"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#eef6ff] text-[#006ee6] flex items-center justify-center">
                    <IconComp className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-[13px] font-bold text-[#0f172a]">
                      {topic.title}
                    </h3>
                    <p className="text-[11px] text-[#64748b] mt-0.5">{topic.lessons}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Recommended courses (See all courses -> opens All Courses page) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#0f172a]">
                Recommended courses
              </h2>
              <p className="text-xs text-[#64748b]">
                Expert-authored comprehensive modules with clinical simulations.
              </p>
            </div>
            <button
              type="button"
              onClick={handleSeeAllCourses}
              className="text-xs font-semibold text-[#006ee6] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>See all courses</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendedCourses.map((course) => (
              <div
                key={course.id}
                className="rounded-2xl bg-white border border-[#e6eef8] overflow-hidden shadow-xs flex flex-col justify-between max-w-[380px] w-full"
              >
                <div className="relative h-32 sm:h-36 w-full overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-white/95 text-[#006ee6] text-[9.5px] font-extrabold uppercase">
                    {course.badge}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/65 text-white text-[9.5px] font-semibold">
                    {course.chapters}
                  </span>
                </div>

                <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <p className="text-[10.5px] font-medium text-[#64748b]">{course.instructor}</p>
                    <h3 className="text-[14px] font-extrabold text-[#0f172a] leading-snug">
                      {course.title}
                    </h3>
                    <p className="text-[11.5px] text-[#64748b] line-clamp-2 leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  <div className="pt-1.5 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[11px] font-bold text-[#0f172a]">
                      <Star className="w-3 h-3 fill-[#f59e0b] text-[#f59e0b]" />
                      <span>{course.rating}</span>
                      <span className="text-[#94a3b8] font-normal">{course.reviews}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (onStartAssessment) {
                          onStartAssessment({ title: course.title, returnRoute: 'courses' });
                        } else if (onSeeAllCourses) {
                          onSeeAllCourses();
                        }
                      }}
                      className="px-3.5 py-1.5 rounded-full bg-[#006ee6] hover:bg-[#0058c9] text-white text-[11px] font-semibold flex items-center gap-1 cursor-pointer transition"
                    >
                      <span>Enroll now</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Helpful resources & Saved learning */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#0f172a]">Helpful resources</h3>
              <button
                type="button"
                onClick={onSeeAllCourses}
                className="text-xs font-semibold text-[#006ee6] hover:underline cursor-pointer"
              >
                Browse all (45)
              </button>
            </div>
            <div className="space-y-2.5">
              {helpfulResources.map((res, idx) => (
                <div
                  key={idx}
                  onClick={onSeeAllCourses}
                  className="rounded-2xl bg-white border border-[#e6eef8] p-3.5 flex items-center justify-between gap-3 hover:border-[#cbd5e1] cursor-pointer transition"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#eef6ff] text-[#006ee6] flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#0f172a] truncate">{res.title}</p>
                      <p className="text-[11px] text-[#64748b] truncate">{res.meta}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-[#006ee6] shrink-0">
                    {res.tag} →
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#0f172a]">Saved learning</h3>
              <button
                type="button"
                onClick={onSeeAllCourses}
                className="text-xs font-semibold text-[#006ee6] hover:underline cursor-pointer"
              >
                View saved (6)
              </button>
            </div>
            <div className="space-y-2.5">
              {savedLearning.map((item, idx) => (
                <div
                  key={idx}
                  onClick={onSeeAllCourses}
                  className="rounded-2xl bg-white border border-[#e6eef8] p-3.5 flex items-center justify-between gap-3 hover:border-[#cbd5e1] cursor-pointer transition"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#eef6ff] text-[#006ee6] flex items-center justify-center shrink-0">
                      <Bookmark className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#0f172a] truncate">{item.title}</p>
                      <p className="text-[11px] text-[#64748b] truncate">{item.meta}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#94a3b8] shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <MobileBottomNav
        activeTab="Learn"
        onNavigateHome={onNavigateHome}
        onNavigateLearn={() => window.scrollTo(0, 0)}
        onNavigatePractice={onNavigatePractice}
        onNavigateLive={onNavigateLiveClasses}
      />
    </div>
  );
}

