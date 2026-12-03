import React, { useState } from 'react';
import {
  Bell,
  Search,
  Play,
  Clock,
  Home,
  Bookmark,
  Sparkles,
} from 'lucide-react';
import canopediaWordmark from '../assets/canopedia-wordmark.png';
import userAvatar from '../assets/user-avatar.png';
import tutorial1Img from '../assets/tutorial-1.png';
import tutorial2Img from '../assets/tutorial-2.png';
import tutorial3Img from '../assets/tutorial-3.png';
import { MobileTopHeader, MobileBottomNav } from './MobileNavigation';

const TUTORIALS = [
  {
    id: 'tut-1',
    category: 'Pharmacology',
    tag: 'PHARMACOLOGY',
    title: 'Pharmacology Basics',
    description:
      'Fundamental principles of drug receptor theory, agonists vs antagonists, and bedside safety.',
    duration: '12 min watch',
    instructor: 'Dr. Elena Rostova, MSN',
    thumbnail: tutorial1Img,
  },
  {
    id: 'tut-2',
    category: 'Clinical Skills',
    tag: 'CRITICAL CARE',
    title: 'Advanced Pharmacology',
    description:
      'Hemodynamics, vasoactive infusions, and norepinephrine titration parameters.',
    duration: '26 min watch',
    instructor: 'Marcus Vance, CCRN',
    thumbnail: tutorial2Img,
  },
  {
    id: 'tut-3',
    category: 'Pharmacology',
    tag: 'CLINICAL GUIDE',
    title: 'The Role of Pharmacokinetics',
    description:
      'Absorption, distribution, metabolism, and excretion (ADME) breakdown with clinical examples.',
    duration: '14 min read',
    instructor: 'Canopedia Editorial',
    thumbnail: tutorial3Img,
  },
  {
    id: 'tut-4',
    category: 'Podcasts',
    tag: 'AUDIO CASE STUDIES',
    title: 'Pharmacology in Everyday Life',
    description:
      'Real shift stories preserving common bedside medication errors and double-checks.',
    duration: '20 min listen',
    instructor: 'Nurse Laura Reed Team',
    thumbnail: tutorial1Img,
  },
  {
    id: 'tut-5',
    category: 'Med-Surg',
    tag: 'CARDIOLOGY',
    title: 'ECG & Cardiac Dysrhythmia',
    description:
      'Rapid identification of STEMI, atrial fibrillation, heart blocks, and immediate nursing actions.',
    duration: '40 min watch',
    instructor: 'Dr. David Kim, MD',
    thumbnail: tutorial2Img,
  },
  {
    id: 'tut-6',
    category: 'Exam Prep',
    tag: 'FLUID PHYSIOLOGY',
    title: 'Fluid & Electrolyte Balance',
    description:
      'Isotonic vs hypotonic solutions, hyponatremia protocols, and safe IV replacement.',
    duration: '18 min watch',
    instructor: 'Sarah Jenkins, BSN',
    thumbnail: tutorial3Img,
  },
  {
    id: 'tut-7',
    category: 'Webinars',
    tag: 'PULMONOLOGY',
    title: 'ABG Analysis Made Simple',
    description:
      'The ROME method simplified: Respiratory Opposite Metabolic Equal for arterial blood gases.',
    duration: '10 min watch',
    instructor: 'James Thorne, RN',
    thumbnail: tutorial1Img,
  },
];

export default function FreeTutorialsPage({
  onNavigateHome,
  onNavigateCourses,
  onNavigatePractice,
  onNavigateLiveClasses,
  onNavigateProfile,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Tutorials');
  const [activeTutorial, setActiveTutorial] = useState(null);

  const navLinks = ['Home', 'Learn', 'Practice', 'Live Classes', 'Study Schedule'];
  const categories = [
    'All Tutorials',
    'Webinars',
    'Pharmacology',
    'Clinical Skills',
    'Med-Surg',
    'Exam Prep',
    'Podcasts',
  ];

  const filteredTutorials = TUTORIALS.filter((t) => {
    const matchesCat =
      activeCategory === 'All Tutorials' || t.category === activeCategory;
    const matchesSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.tag.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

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
              const isActive = link === 'Home';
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
      <main className="w-full md:w-[92%] max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-6 pt-4 md:pt-6 space-y-6 text-left">
        {/* Breadcrumb & Header */}
        <section className="space-y-3">
          <div className="flex items-center gap-1.5 text-xs text-[#64748b]">
            <button
              type="button"
              onClick={onNavigateHome}
              className="flex items-center gap-1 hover:text-[#006ee6] cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <span>/</span>
            <span className="font-semibold text-[#0f172a]">Free Tutorials</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-[28px] font-extrabold text-[#0f172a] tracking-tight">
                Free Tutorials
              </h1>
              <p className="text-xs sm:text-[13px] text-[#64748b]">
                Access high-yield clinical webinars, video lessons, pharmacology reviews, and bedside
                podcasts.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search free tutorials..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#e2e8f0] text-xs text-[#0f172a] placeholder:text-[#94a3b8] outline-hidden focus:border-[#006ee6]"
              />
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition ${
                    isActive
                      ? 'bg-[#0f172a] text-white shadow-xs'
                      : 'bg-white border border-[#e2e8f0] text-[#475569] hover:bg-[#f1f5f9]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </section>

        {/* Featured Tutorial Banner */}
        <section className="space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#0f172a]">
            <span className="w-2 h-2 rounded-full bg-[#006ee6]" />
            <span>Featured Tutorial</span>
          </div>

          <div className="rounded-3xl bg-[#0b1324] text-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-md">
            <div className="lg:col-span-6 relative min-h-[210px] bg-gradient-to-br from-[#0f172a] to-[#1e293b] flex items-center justify-center p-6">
              <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-[#006ee6] text-white text-[10px] font-bold uppercase">
                FREE WEBINAR
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveTutorial({
                    title: 'Drug Interactions Explained: High-Alert Medications',
                    duration: '45 min session',
                  })
                }
                aria-label="Play featured tutorial"
                className="w-14 h-14 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-xs flex items-center justify-center text-white cursor-pointer transition"
              >
                <Play className="w-6 h-6 fill-white ml-0.5" />
              </button>
              <span className="absolute bottom-4 right-4 px-2.5 py-1 rounded-md bg-black/55 text-white text-[10.5px] font-medium">
                45 min session
              </span>
            </div>

            <div className="lg:col-span-6 p-6 sm:p-7 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[10.5px] font-bold text-[#38bdf8] uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>HIGH-YIELD PHARMACOLOGY</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold leading-snug">
                  Drug Interactions Explained: High-Alert Medications
                </h2>
                <p className="text-xs text-[#94a3b8] leading-relaxed">
                  Master critical cytochrome P450 enzyme mechanisms, synergistic adverse reactions,
                  and bedside monitoring protocols for Warfarin, Heparin, Digoxin, and Amiodarone.
                </p>
              </div>

              <div className="flex items-center gap-3 flex-wrap pt-1">
                <button
                  type="button"
                  onClick={() =>
                    setActiveTutorial({
                      title: 'Drug Interactions Explained: High-Alert Medications',
                      duration: '45 min session',
                    })
                  }
                  className="px-5 py-2.5 rounded-full bg-[#006ee6] hover:bg-[#0058c9] text-white text-xs font-semibold flex items-center gap-2 cursor-pointer transition"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>Watch Tutorial</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Core Tutorial Cards Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#0f172a]">
                Core Nursing Video & Audio Lessons
              </h2>
              <p className="text-xs text-[#64748b]">
                High-yield concepts broken into manageable, bedside-ready formats.
              </p>
            </div>
            <span className="text-xs font-medium text-[#64748b]">
              Showing {filteredTutorials.length} tutorials
            </span>
          </div>

          {filteredTutorials.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#e6eef8] p-8 text-center text-xs text-[#64748b]">
              No tutorials match your search or selected category.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredTutorials.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-white border border-[#e6eef8] overflow-hidden shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-36 w-full bg-[#0f172a] overflow-hidden">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-full h-full object-cover opacity-80"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#10b981] text-white text-[9.5px] font-extrabold uppercase tracking-wider">
                        FREE
                      </span>
                      <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/70 text-white text-[10px] font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {item.duration}
                      </span>
                    </div>

                    <div className="p-4 space-y-1.5">
                      <span className="text-[10px] font-extrabold text-[#006ee6] uppercase tracking-wider">
                        {item.tag}
                      </span>
                      <h3 className="text-sm font-bold text-[#0f172a] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#64748b] line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-1 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveTutorial(item)}
                      className="flex-1 py-2 px-3 rounded-full bg-[#006ee6] hover:bg-[#0058c9] text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>Watch Tutorial</span>
                    </button>
                    <button
                      type="button"
                      aria-label="Save tutorial"
                      className="p-2 rounded-full border border-[#e2e8f0] text-[#64748b] hover:text-[#006ee6] cursor-pointer"
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Simple Preview Modal when Watch Tutorial is clicked */}
      {activeTutorial && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveTutorial(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 text-left shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#ecfdf5] text-[#059669] text-[10px] font-extrabold uppercase">
              FREE TUTORIAL
            </span>
            <h3 className="text-base font-bold text-[#0f172a]">{activeTutorial.title}</h3>
            <p className="text-xs text-[#64748b]">
              Duration: {activeTutorial.duration}. Video player preview ready.
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setActiveTutorial(null)}
                className="px-5 py-2 rounded-full bg-[#006ee6] text-white text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <MobileBottomNav
        activeTab="Home"
        onNavigateHome={onNavigateHome}
        onNavigateLearn={onNavigateCourses}
        onNavigatePractice={onNavigatePractice}
        onNavigateLive={onNavigateLiveClasses}
      />
    </div>
  );
}

