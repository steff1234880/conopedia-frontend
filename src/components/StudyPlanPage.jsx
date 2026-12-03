import React from 'react';
import {
  Bell,
  Home,
  Clock,
  Check,
  ShieldCheck,
} from 'lucide-react';
import canopediaWordmark from '../assets/canopedia-wordmark.png';
import userAvatar from '../assets/user-avatar.png';
import studyPlanHero from '../assets/mobile-study-plan-hero.png';
import { MobileTopHeader, MobileBottomNav } from './MobileNavigation';

export default function StudyPlanPage({
  onNavigateHome,
  onNavigateCourses,
  onNavigatePractice,
  onNavigateLiveClasses,
  onNavigateProfile,
  onConfigureStudyPlan,
}) {
  const navLinks = ['Home', 'Learn', 'Practice', 'Live Classes', 'Study Schedule'];

  const benefits = [
    'Smart pacing based on your exam date',
    'Focused revision on high-yield NCLEX topics',
    'Flexible weekly schedule that fits your shifts',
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
                    if (link === 'Learn' && onNavigateCourses) onNavigateCourses();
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
      <main className="w-full md:w-[92%] max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-6 pt-4 md:pt-7 space-y-5 text-left">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#64748b]">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-1 hover:text-[#006ee6] cursor-pointer transition"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={onNavigateCourses}
            className="hover:text-[#006ee6] cursor-pointer transition font-medium"
          >
            Learn
          </button>
          <span>/</span>
          <span className="font-semibold text-[#006ee6]">Study Plan</span>
        </nav>

        {/* Page Heading Row */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h1 className="text-2xl sm:text-[32px] font-extrabold text-[#0f172a] tracking-tight">
            Study plan
          </h1>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#eef5ff] border border-[#dceafe] text-[11px] font-medium text-[#475569]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#64748b]" />
            Ready when you are
          </span>
        </div>

        {/* Main Bordered Light-Blue Container */}
        <section className="rounded-[28px] border border-[#dceafe] bg-gradient-to-br from-white via-[#f9fbff] to-[#eef5ff] shadow-[0_8px_30px_rgba(15,23,42,0.04)] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Section */}
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#eef5ff] border border-[#dceafe] text-[#0066e6] text-[10.5px] font-extrabold uppercase tracking-[0.05em]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>YOUR PERSONAL PATHWAY</span>
            </span>

            <div className="space-y-2.5">
              <h2 className="text-2xl sm:text-[28px] font-extrabold text-[#0f172a] tracking-tight leading-snug">
                No study plan yet
              </h2>
              <p className="text-xs sm:text-[14px] text-[#64748b] leading-relaxed max-w-[430px]">
                Create a personalised weekly path to stay focused and reach your exam goal with
                confidence.
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  if (onConfigureStudyPlan) {
                    onConfigureStudyPlan();
                  } else {
                    window.location.hash = '/study-schedule';
                  }
                }}
                className="w-full sm:w-auto px-7 h-[46px] rounded-full bg-[#0066cc] hover:bg-[#0058b3] active:bg-[#004c9e] text-white text-[13.5px] font-semibold shadow-[0_6px_18px_rgba(0,102,204,0.24)] transition cursor-pointer"
              >
                Configure my study plan
              </button>

              <p className="flex items-center gap-1.5 text-[11.5px] text-[#64748b]">
                <Clock className="w-3.5 h-3.5 text-[#94a3b8]" />
                <span>Takes approx. 2 minutes</span>
              </p>
            </div>

            <div className="border-t border-[#e6eef8] pt-5 space-y-3">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#334155]">
                  <span className="w-5 h-5 rounded-full bg-[#e6f1ff] text-[#0066cc] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[2.8]" />
                  </span>
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Section: Nurse Studying at Desk with Calendar Illustration */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="w-full max-w-[440px] rounded-[24px] overflow-hidden shadow-[0_8px_24px_rgba(15,23,42,0.06)] bg-[#d6e7f2]">
              <img
                src={studyPlanHero}
                alt="Nurse studying at a desk with weekly study calendar"
                className="w-full h-auto object-cover block pointer-events-none select-none"
                loading="eager"
              />
            </div>
          </div>
        </section>
      </main>

      <MobileBottomNav
        activeTab="Learn"
        onNavigateHome={onNavigateHome}
        onNavigateLearn={onNavigateCourses}
        onNavigatePractice={onNavigatePractice}
        onNavigateLive={onNavigateLiveClasses}
      />
    </div>
  );
}

