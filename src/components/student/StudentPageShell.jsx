import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Bell } from 'lucide-react';
import canopediaWordmark from '../../assets/canopedia-wordmark.png';
import userAvatar from '../../assets/mobile-header-avatar.png';
import { MobileTopHeader, MobileBottomNav } from '../MobileNavigation';

/**
 * Shared frame for the Figma student pages: Enroll, Checkout, Medical-Surgical,
 * Live Class, My Study Plan and Study Guides.
 *
 * Every page uses CONTAINER, so header and content share the same edges:
 * 80px side gutters on the 1280px / 1440px Figma frames.
 */
export const CONTAINER = 'w-full max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 xl:px-20';

const MOBILE_TABS = { Home: 'Home', Learn: 'Learn', Practice: 'Practice', 'Live Classes': 'Live' };

export default function StudentPageShell({ activeNav, nav, notice, children }) {
  const links = [
    ['Home', nav.onNavigateHome],
    ['Learn', nav.onNavigateCourses],
    ['Practice', nav.onNavigatePractice],
    ['Live Classes', nav.onNavigateLiveClasses],
    ['Study Schedule', nav.onNavigateStudySchedule],
  ];

  return (
    <div className="min-h-screen w-full bg-[#f8f9ff] text-[#0b1c30] text-left selection:bg-[#006ee6] selection:text-white pb-28 md:pb-12">
      <MobileTopHeader
        onNavigateHome={nav.onNavigateHome}
        onNavigateProfile={nav.onNavigateProfile}
      />

      <header className="hidden md:block sticky top-0 z-40 bg-white border-b border-[#eef2f6]">
        <div className={`${CONTAINER} h-[78px] flex items-center justify-between gap-3`}>
          <button
            type="button"
            onClick={nav.onNavigateHome}
            aria-label="Canopedia Home"
            className="relative shrink-0 w-[112px] lg:w-[160px] aspect-[318/72] overflow-hidden cursor-pointer"
          >
            {/* The PNG has wide transparent margins; offset it so the mark fills the box. */}
            <img src={canopediaWordmark} alt="" className="absolute max-w-none w-[215.1%] -left-[57.5%] -top-[16.7%]" />
          </button>

          <nav aria-label="Primary" className="flex items-center lg:gap-2">
            {links.map(([label, onClick]) => {
              const isActive = label === activeNav;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={onClick}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-2.5 lg:px-3 h-7 rounded-full text-[13px] lg:text-[14px] font-medium whitespace-nowrap transition cursor-pointer ${
                    isActive
                      ? 'bg-[#0070f3] text-white'
                      : 'text-[#334155] hover:text-[#0f172a] hover:bg-[#f1f5f9]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 lg:gap-5 shrink-0">
            <span className="relative p-1 text-[#1e293b]">
              <Bell className="w-5 h-5" aria-hidden="true" />
              <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-[#ba1a1a]" />
            </span>
            <button
              type="button"
              onClick={nav.onNavigateProfile}
              aria-label="Open profile"
              className="flex items-center gap-2 text-left cursor-pointer"
            >
              <span className="w-8 h-8 rounded-full overflow-hidden shrink-0">
                <img src={userAvatar} alt="" className="w-full h-full object-cover scale-[1.2] origin-bottom" />
              </span>
              <span className="hidden lg:block leading-tight">
                <span className="flex items-center gap-1.5">
                  <span className="text-[12px] font-semibold">Ananya</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#dbe6ff] text-[#0058be] tracking-wide">
                    PREMIUM
                  </span>
                </span>
                <span className="block text-[11px] text-[#64748b]">NCLEX-RN Prep</span>
              </span>
            </button>
          </div>
        </div>
      </header>

      {children}

      {notice && (
        <div
          role="status"
          className="fixed z-[60] left-1/2 -translate-x-1/2 bottom-24 md:bottom-8 w-max max-w-[calc(100vw-40px)] px-4 py-2.5 rounded-xl bg-[#0b1c30] text-white text-[13px] shadow-lg"
        >
          {notice}
        </div>
      )}

      <MobileBottomNav
        activeTab={MOBILE_TABS[activeNav] || 'Learn'}
        onNavigateHome={nav.onNavigateHome}
        onNavigateLearn={nav.onNavigateCourses}
        onNavigatePractice={nav.onNavigatePractice}
        onNavigateLive={nav.onNavigateLiveClasses}
      />
    </div>
  );
}

/** Short status message for actions that have no backend yet. */
export function useNotice() {
  const [notice, setNotice] = useState('');
  const timer = useRef(null);

  const showNotice = useCallback((message) => {
    clearTimeout(timer.current);
    setNotice(message);
    timer.current = setTimeout(() => setNotice(''), 3000);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return [notice, showNotice];
}

/** items: [{ label, onClick?, icon? }]; the last item is the current page. */
export function Breadcrumb({ items, separator = '›' }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[12px]">
      {items.map(({ label, onClick, icon: Icon }, i) => {
        const isLast = i === items.length - 1;
        return (
          <React.Fragment key={label}>
            {isLast ? (
              <span aria-current="page" className="font-semibold text-[#0062cc]">{label}</span>
            ) : (
              <button
                type="button"
                onClick={onClick}
                className="inline-flex items-center gap-1 font-medium text-[#334155] hover:text-[#0062cc] cursor-pointer"
              >
                {Icon && <Icon className="w-3.5 h-3.5" />}
                {label}
              </button>
            )}
            {!isLast && <span aria-hidden="true" className="text-[#94a3b8]">{separator}</span>}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

export function ProgressBar({ value, label, className = 'h-2', barClass = 'bg-[#0058be]' }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`w-full rounded-full bg-[#e5eeff] overflow-hidden ${className}`}
    >
      <div className={`h-full rounded-full ${barClass}`} style={{ width: `${value}%` }} />
    </div>
  );
}
