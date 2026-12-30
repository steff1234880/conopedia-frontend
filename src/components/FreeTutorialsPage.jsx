import React, { useState } from 'react';
import {
  Bookmark, BookOpen, CalendarPlus, ChevronRight, CircleCheck, Clock3, FileText, Home, Mic, Play,
  Search, Video,
} from 'lucide-react';
import StudentPageShell, { Breadcrumb, CONTAINER, useNotice } from './student/StudentPageShell';
import { CARD, LABEL, PAGE_TITLE, PRIMARY, SECTION_TITLE, WORD_GAP } from './student/lessonData';

const CATEGORIES = ['All Tutorials', 'Webinars', 'Pharmacology', 'Clinical Skills', 'Med-Surg', 'Exam Prep', 'Podcasts'];

const TYPES = {
  VIDEO: { icon: Play, badge: 'bg-[#0070f3]', text: 'text-[#0062cc]', verb: 'watch' },
  WEBINAR: { icon: Play, badge: 'bg-[#0070f3]', text: 'text-[#0062cc]', verb: 'watch' },
  ARTICLE: { icon: FileText, badge: 'bg-[#0369a1]', text: 'text-[#0369a1]', verb: 'read' },
  GUIDE: { icon: FileText, badge: 'bg-[#0369a1]', text: 'text-[#0369a1]', verb: 'read' },
  PODCAST: { icon: Mic, badge: 'bg-[#9333ea]', text: 'text-[#9333ea]', verb: 'listen' },
};

// In "Most Popular" order.
const TUTORIALS = [
  { id: 'basics', type: 'VIDEO', categories: ['Pharmacology'], tag: 'PHARMACOLOGY', level: 'Beginner', title: 'Pharmacology Basics', description: 'Fundamental principles of drug receptor theory, agonists vs antagonists, and bedside safety.', minutes: 12, initials: 'ER', author: 'Elena Rostova, MSN' },
  { id: 'advanced', type: 'VIDEO', categories: ['Pharmacology', 'Clinical Skills'], tag: 'CRITICAL CARE', level: 'Advanced', levelStyle: 'text-[#b45309] font-semibold', title: 'Advanced Pharmacology', description: 'Hemodynamics, vasoactive infusions, and norepinephrine titration parameters.', minutes: 25, initials: 'MV', author: 'Marcus Vance, CCRN' },
  { id: 'kinetics', type: 'ARTICLE', categories: ['Pharmacology'], tag: 'CLINICAL GUIDE', level: 'All Levels', title: 'The Role of Pharmacokinetics', description: 'Absorption, distribution, metabolism, and excretion (ADME) breakdown with clinical examples.', minutes: 15, initials: 'CE', author: 'Canopedia Editorial' },
  { id: 'everyday', type: 'PODCAST', categories: ['Pharmacology', 'Podcasts'], tag: 'AUDIO CASE STUDIES', level: 'Episode 14', title: 'Pharmacology in Everyday Life', description: 'Real shift stories: preventing 5 common bedside medication errors and handling double-checks.', minutes: 30, initials: 'NL', author: 'Nurse Lore Host Team' },
  { id: 'ecg', type: 'WEBINAR', categories: ['Webinars', 'Med-Surg'], tag: 'CARDIOLOGY', level: 'Certified', levelStyle: 'text-[#047857] font-semibold', title: 'ECG & Cardiac Dysrhythmia', description: 'Rapid identification of STEMI, atrial fibrillation, heart blocks, and immediate nursing actions.', minutes: 40, initials: 'DK', author: 'Dr. David Kim, MD' },
  { id: 'fluids', type: 'VIDEO', categories: ['Med-Surg', 'Exam Prep'], tag: 'FLUID PHYSIOLOGY', level: 'Foundational', title: 'Fluid & Electrolyte Balance', description: 'Isotonic vs hypotonic solutions, hyponatremia protocols, and safe IV replacement.', minutes: 18, initials: 'AR', author: 'Nurse Ashleigh, BSN' },
  { id: 'abg', type: 'GUIDE', categories: ['Clinical Skills', 'Exam Prep'], tag: 'PULMONOLOGY', level: 'QUICK SHEET', levelStyle: 'text-[#0062cc] font-semibold', title: 'ABG Analysis Made Simple', description: 'The ROME method simplified: Respiratory Opposite, Metabolic Equal for arterial blood gases.', minutes: 10, initials: 'JT', author: 'James Thorne, RRT' },
];
const LIBRARY_SIZE = 68;

const SORTS = {
  'Most Popular': null,
  'Shortest first': (a, b) => a.minutes - b.minutes,
  'Longest first': (a, b) => b.minutes - a.minutes,
  'Title A–Z': (a, b) => a.title.localeCompare(b.title),
};

const SESSIONS = [
  { id: 'ngn', weekday: 'WED', day: '18', tomorrow: true, topic: 'Next-Gen NCLEX', topicStyle: 'border-[#a7f3d0] bg-[#ecfdf5] text-[#047857]', time: '6:00 PM – 7:30 PM EST', title: 'NCLEX-RN Next-Gen Case Study Breakdown & Clinical Decision Making', host: 'Nurse Alex Morgan, MSN, RN', seats: '120 Students Attending', extra: 'Recording Provided Post-Session' },
  { id: 'pat', weekday: 'THU', day: '20', topic: 'Pediatric Care', topicStyle: 'border-[#bae6fd] bg-[#f0f9ff] text-[#0369a1]', time: '4:30 PM – 5:45 PM EST', title: 'Pediatric Assessment Triangle (PAT) & Pediatric Decompensation Signs', host: 'Prof. Leena Joseph, CPNP', seats: '95 Students Attending', extra: 'Downloadable Reference PDF' },
  { id: 'quiz', weekday: 'SAT', day: '22', topic: 'Pharmacology', topicStyle: 'border-[#e9d5ff] bg-[#faf5ff] text-[#7e22ce]', time: '11:00 AM – 1:00 PM EST', title: 'Pharmacology Rapid-Fire Quiz & Rationales: Top 50 Prescribed Medications', host: 'Dr. Sarah Chen, PharmD', seats: 'Only 15 Seats Left', seatsStyle: 'font-semibold text-[#be123c]', extra: 'Interactive Polling' },
];

const LINK = 'text-[12px] font-semibold text-[#0062cc] hover:text-[#004a9c] whitespace-nowrap cursor-pointer';

function toggle(list, id) {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

function TutorialCard({ item, saved, onOpen, onSave }) {
  const type = TYPES[item.type];
  const Icon = type.icon;
  return (
    <li className={`${CARD} overflow-hidden flex flex-col`}>
      <div className="relative h-[132px] bg-[#0f172a] flex items-center justify-center">
        <span className={`absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-white ${LABEL} ${type.badge}`}>{item.type}</span>
        <button type="button" aria-label={`Open ${item.title}`} onClick={onOpen} className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer">
          <Icon className={`w-4 h-4 ${Icon === Play ? 'fill-white ml-0.5' : ''}`} />
        </button>
        <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/70 text-white text-[11px] leading-4">{item.minutes} min {type.verb}</span>
      </div>
      <div className="flex-1 p-3.5 flex flex-col">
        <p className="flex items-center justify-between gap-2 text-[11px] leading-4">
          <span className={`${LABEL} ${type.text}`}>{item.tag}</span>
          <span className={`whitespace-nowrap ${item.levelStyle || 'text-[#64748b]'}`}>{item.level}</span>
        </p>
        <h3 className="mt-1 text-[14px] leading-5 font-semibold">{item.title}</h3>
        <p className="mt-1 text-[12px] leading-[17px] text-[#64748b] line-clamp-2">{item.description}</p>
        <div className="mt-auto pt-3">
          <div className="pt-2.5 border-t border-[#eef2f7] flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#e0efff] text-[#0058be] text-[9px] font-bold flex items-center justify-center shrink-0">{item.initials}</span>
            <span className="flex-1 min-w-0 text-[12px] leading-4 text-[#475569]">{item.author}</span>
            <button type="button" aria-label={`Save ${item.title}`} aria-pressed={saved} onClick={onSave} className={`w-7 h-7 -mr-1.5 rounded-lg hover:bg-[#eff5ff] flex items-center justify-center cursor-pointer ${saved ? 'text-[#0062cc]' : 'text-[#64748b]'}`}><Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} /></button>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function FreeTutorialsPage({ nav }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All Tutorials');
  const [sort, setSort] = useState('Most Popular');
  const [saved, setSaved] = useState([]);
  const [reserved, setReserved] = useState([]);
  const [notice, showNotice] = useNotice();

  const term = query.trim().toLowerCase();
  const visible = TUTORIALS.filter(
    (t) =>
      (category === 'All Tutorials' || t.categories.includes(category)) &&
      `${t.title} ${t.description} ${t.tag}`.toLowerCase().includes(term)
  );
  if (SORTS[sort]) visible.sort(SORTS[sort]);

  const openTutorial = (title) => showNotice(`“${title}” isn’t available to open yet.`);
  const save = (id) => setSaved((list) => toggle(list, id));
  const reserve = (session) => {
    showNotice(reserved.includes(session.id) ? 'Your seat has been released.' : `Your free seat is reserved for Oct ${session.day}.`);
    setReserved((list) => toggle(list, session.id));
  };

  return (
    <StudentPageShell activeNav="Home" nav={nav} notice={notice}>
      <main className={`${CONTAINER} ${WORD_GAP} pt-3`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Breadcrumb separator="/" items={[{ label: 'Home', icon: Home, onClick: nav.onNavigateHome }, { label: 'Free Tutorials' }]} />
          <p className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[#cfe3ff] bg-[#e6f0ff] text-[#0058be] text-[11px] leading-4 font-semibold"><span className="w-1.5 h-1.5 rounded-full bg-[#0070f3] shrink-0" /> Updated for 2025 NCSBN &amp; Regional Licensing Test Plans</p>
        </div>

        <div className="mt-2 flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <h1 className={PAGE_TITLE}>Free Tutorials</h1>
            <p className="text-[13px] leading-5 text-[#64748b]">Access high-yield clinical webinars, video lessons, pharmacology reviews, and bedside podcasts</p>
          </div>
          <label className="relative block w-full md:w-64 shrink-0">
            <span className="sr-only">Search free tutorials</span>
            <Search className="w-4 h-4 text-[#64748b] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search free tutorials..." className="w-full h-9 pl-9 pr-3 rounded-full border border-[#d9e2ec] bg-white text-[13px] placeholder:text-[#64748b] outline-none focus:border-[#0062cc] focus:ring-1 focus:ring-[#0062cc]" />
          </label>
        </div>

        <div className="mt-3.5 pb-3 border-b border-[#e6edf5] flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="Filter tutorials" className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((name) => (
              <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)} className={`h-8 px-3 rounded-full border text-[12px] font-medium whitespace-nowrap transition cursor-pointer ${category === name ? 'bg-[#0f172a] border-[#0f172a] text-white' : 'bg-white border-[#e1eaf5] text-[#475569] hover:bg-[#f1f5f9]'}`}>{name}</button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-[12px] text-[#64748b]">
            Sort by:
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-8 px-2.5 rounded-lg border border-[#d9e2ec] bg-white text-[12px] font-medium text-[#0b1c30] cursor-pointer outline-none focus:border-[#0062cc]">
              {Object.keys(SORTS).map((name) => <option key={name}>{name}</option>)}
            </select>
          </label>
        </div>

        <section aria-label="Featured tutorial" className="mt-5">
          <div className="mb-2.5 flex items-center justify-between gap-3">
            <h2 className={`flex items-center gap-2 ${SECTION_TITLE}`}><span className="w-2 h-2 rounded-full bg-[#0070f3]" /> Featured Tutorial</h2>
            <button type="button" onClick={() => showNotice('More featured tutorials aren’t available yet.')} className={LINK}>View all featured</button>
          </div>
          <div className="rounded-2xl overflow-hidden bg-[#0f172a] text-white grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] shadow-[0_8px_20px_rgba(11,28,48,0.14)]">
            <div className="relative min-h-[200px] bg-[#020617] flex items-center justify-center">
              <span className={`absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#0070f3] ${LABEL}`}><Video className="w-3 h-3" /> WEBINAR</span>
              <button type="button" aria-label="Play featured tutorial" onClick={() => openTutorial('Drug Interactions Explained')} className="w-14 h-14 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition cursor-pointer"><Play className="w-5 h-5 fill-white ml-0.5" /></button>
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2 py-1 rounded border border-white/10 bg-[#0f172a] text-[11px] leading-4"><Clock3 className="w-3 h-3" /> 45 min session</span>
            </div>
            <div className="p-4 md:p-5">
              <p className="flex flex-wrap items-center gap-x-2 text-[11px] leading-4 text-[#94a3b8]"><span className={`${LABEL} text-white`}>HIGH-YIELD PHARMACOLOGY</span> • Next-Gen NCLEX Aligned</p>
              <h3 className="mt-1.5 text-[20px] leading-[26px] font-bold tracking-[-0.02em] text-balance">Drug Interactions Explained: High-Alert Medications</h3>
              <p className="mt-1.5 text-[12px] leading-[18px] text-[#a8b5c7]">Master critical cytochrome P450 enzyme mechanisms, synergistic adverse reactions, and bedside monitoring protocols for Warfarin, Heparin, Digoxin, and Amiodarone.</p>
              <ul className="mt-2.5 flex flex-wrap gap-1.5">
                {['High-Alert Meds', 'Heparin vs Warfarin', 'Potassium Sparing'].map((topic) => <li key={topic} className="px-2 py-0.5 rounded bg-white/10 text-[11px] leading-4 text-[#cbd5e1]">{topic}</li>)}
              </ul>
              <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#f59e0b] text-[rgb(15,23,42)] text-[11px] font-bold flex items-center justify-center shrink-0">SC</span>
                <p className="text-[11px] leading-4 text-[#94a3b8]"><strong className="block text-[12px] font-semibold text-white">Dr. Sarah Chen, PharmD, BCPS</strong>Clinical Pharmacologist &amp; Nurse Educator</p>
              </div>
              <div className="mt-3 flex gap-2">
                <button type="button" onClick={() => openTutorial('Drug Interactions Explained')} className={`${PRIMARY} flex-1 h-9 rounded-xl flex items-center justify-center gap-2`}><Play className="w-3.5 h-3.5 fill-white" /> Watch Session Now</button>
                <button type="button" aria-pressed={saved.includes('featured')} onClick={() => save('featured')} className="h-9 px-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-[13px] font-semibold flex items-center gap-1.5 cursor-pointer"><Bookmark className={`w-3.5 h-3.5 ${saved.includes('featured') ? 'fill-white' : ''}`} /> {saved.includes('featured') ? 'Saved' : 'Save'}</button>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Core lessons" className="mt-7">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className={SECTION_TITLE}>Core Nursing Video &amp; Audio Lessons</h2>
              <p className="text-[12px] leading-4 text-[#64748b]">High-yield concepts broken into manageable, bedside-ready formats.</p>
            </div>
            <p role="status" className="text-[12px] leading-4 text-[#64748b]">Showing {visible.length} of {LIBRARY_SIZE} items</p>
          </div>
          {visible.length === 0 && <p className={`${CARD} mb-4 p-6 text-center text-[13px] text-[#64748b]`}>No tutorials match your search or selected category.</p>}
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {visible.map((item) => <TutorialCard key={item.id} item={item} saved={saved.includes(item.id)} onOpen={() => openTutorial(item.title)} onSave={() => save(item.id)} />)}
            <li className="rounded-2xl bg-gradient-to-br from-[#0070f3] to-[#075985] text-white p-4 flex flex-col">
              <span className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center"><BookOpen className="w-[18px] h-[18px]" /></span>
              <h3 className="mt-3 text-[16px] leading-[22px] font-bold">Need 200+ More Free Rationales?</h3>
              <p className="mt-1.5 mb-4 text-[12px] leading-[18px] text-white/90">Unlock our complete repository of cheat sheets, downloadable dosage cards, and clinical flashcards.</p>
              <button type="button" onClick={() => { setCategory('All Tutorials'); setQuery(''); showNotice('The full tutorial library isn’t available yet.'); }} className="mt-auto w-full h-9 rounded-xl bg-white hover:bg-[#eaf3ff] text-[#0058be] text-[12px] font-semibold cursor-pointer">Explore All 68+ Tutorials</button>
            </li>
          </ul>
        </section>

        <section aria-label="Upcoming live classes" className={`${CARD} mt-7 p-4 md:p-5`}>
          <div className="pb-3 border-b border-[#eef2f7] flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className={`flex flex-wrap items-center gap-x-2 gap-y-1 ${SECTION_TITLE}`}>
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border border-[#fecdd3] bg-[#fff1f2] text-[#be123c] ${LABEL}`}><span className="w-1.5 h-1.5 rounded-full bg-[#e11d48]" /> LIVE SESSIONS</span>
                Upcoming Free Live Classes &amp; Clinical Q&amp;As
              </h2>
              <p className="mt-0.5 text-[12px] leading-4 text-[#64748b]">Interact with nurse educators, ask real-time clinical questions, and review difficult test rationales.</p>
            </div>
            <button type="button" onClick={nav.onNavigateLiveClasses} className={`${LINK} inline-flex items-center gap-1`}>View full live calendar <ChevronRight className="w-3.5 h-3.5" /></button>
          </div>
          <ul className="divide-y divide-[#eef2f7]">
            {SESSIONS.map((s) => {
              const isReserved = reserved.includes(s.id);
              return (
                <li key={s.id} className="py-3.5 last:pb-0 flex flex-col md:flex-row md:items-center gap-3">
                  <div className="flex-1 min-w-0 flex gap-3">
                    <p className={`w-12 h-[52px] rounded-xl border text-center text-[10px] leading-[14px] font-semibold flex flex-col justify-center shrink-0 ${s.tomorrow ? 'border-[#bfdcff] bg-[#eff6ff] text-[#0062cc]' : 'border-[#e2e8f0] bg-[#f1f5f9] text-[#475569]'}`}>{s.weekday}<strong className="text-[16px] leading-[18px] text-[#0b1c30]">{s.day}</strong>OCT</p>
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] leading-4 text-[#64748b]">
                        {s.tomorrow && <span className={`${LABEL} text-[#0062cc]`}>TOMORROW</span>}
                        <span className={`px-1.5 rounded border font-medium ${s.topicStyle}`}>{s.topic}</span>
                        <span className="inline-flex items-center gap-1"><Clock3 className="w-3 h-3" /> {s.time}</span>
                      </p>
                      <h3 className="mt-0.5 text-[14px] leading-5 font-semibold">{s.title}</h3>
                      <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-[12px] leading-[18px] text-[#64748b]">
                        <span><span className="inline-block w-1.5 h-1.5 mr-1.5 rounded-full bg-[#10b981] align-middle" />Host: <strong className="font-semibold text-[#334155]">{s.host}</strong></span>
                        <span className={s.seatsStyle || 'text-[#0062cc]'}>{s.seats}</span>
                        <span>{s.extra}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button type="button" aria-label={`Add ${s.title} to calendar`} onClick={() => showNotice('Adding to your calendar isn’t available yet.')} className="h-9 px-3 rounded-xl border border-[#e1eaf5] bg-white hover:bg-[#f8fafc] text-[12px] font-medium text-[#334155] flex items-center gap-1.5 whitespace-nowrap cursor-pointer"><CalendarPlus className="w-3.5 h-3.5" /> Calendar</button>
                    <button type="button" aria-pressed={isReserved} onClick={() => reserve(s)} className={`flex-1 md:flex-none md:w-[138px] h-9 px-3 rounded-xl text-[12px] font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap transition cursor-pointer ${isReserved ? 'bg-[#d1fae5] hover:bg-[#bbf3d9] text-[#047857]' : 'bg-[#0070f3] hover:bg-[#0060d1] text-white'}`}>{isReserved ? <><CircleCheck className="w-3.5 h-3.5" /> Seat reserved</> : 'Reserve Free Seat'}</button>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
    </StudentPageShell>
  );
}
