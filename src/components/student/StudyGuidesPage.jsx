import React, { useState } from 'react';
import {
  ArrowRight, Baby, BookOpen, BookmarkPlus, Check, Clock, ExternalLink, PillBottle, Stethoscope,
} from 'lucide-react';
import StudentPageShell, { CONTAINER, useNotice } from './StudentPageShell';

const CATEGORIES = [
  [BookOpen, 'Critical care', 16, ['ICU Protocols', 'Hemodynamics', 'Ventilators']],
  [PillBottle, 'Pharmacology', 12, ['Dosage & Toxicities', 'High-Alert', 'Antidotes']],
  [Stethoscope, 'Adult health', 24, ['Med-Surg', 'Fluid & Lytes', 'Endocrine']],
  [Baby, 'Maternal & child', 14, ['OB & Pediatrics', 'Antepartum', 'APGAR & Triage']],
];

const RECENT_SUMMARY = [
  ['ABG & Acid-Base Clinical Guide', 'Critical Care', 14],
  ['High-Alert Meds (ISMP Standards)', 'Pharmacology', 22],
  ['EKG & Dysrhythmia Algorithm', 'Adult Health', 18],
];

const GUIDES = [
  { id: 'abg', category: 'Critical care', tag: 'bg-[#e8f2ff] text-[#0058be]', topic: 'Diagnostics', title: 'ABG & acid-base essentials', opened: 'Opened 18 min ago', pages: 14 },
  { id: 'meds', category: 'Pharmacology', tag: 'bg-[#f8efff] text-[#9333ea]', topic: 'Medication safety', title: 'High-alert medications', opened: 'Opened yesterday', pages: 22 },
  { id: 'cardiac', category: 'Adult health', tag: 'bg-[#ffecec] text-[#be123c]', topic: 'Cardiovascular', title: 'Cardiac rhythm quick guide', opened: 'Opened 3 days ago', pages: 18 },
  { id: 'postpartum', category: 'Maternal & child', tag: 'bg-[#e9fbf3] text-[#0f766e]', topic: 'Postnatal care', title: 'Postpartum assessment', opened: 'Opened Sep 28', pages: 12 },
];

const TABS = [
  { id: 'categories', label: 'Categories' },
  { id: 'recent', label: 'Recently opened', count: 4 },
  { id: 'saved', label: 'Saved guides', count: 11 },
];

// Compact type scale, same as Enroll and Checkout: 24 title, 18 section, 14 card heading,
// 13 body, 12 supporting, 10 label.
const SECTION_TITLE = 'text-[17px] leading-6 md:text-[18px] font-bold tracking-[-0.01em]';
const WORD_GAP = '[word-spacing:1.25px] [&_button]:[word-spacing:1.25px]';
const CARD = 'bg-white rounded-2xl shadow-[0_1px_3px_rgba(11,28,48,0.05)]';

function PdfThumb({ small = false }) {
  return (
    <span aria-hidden="true" className={`${small ? 'w-[26px] h-[32px] p-[3px] rounded text-[4.5px]' : 'w-12 h-[60px] p-2 rounded-lg text-[8px]'} border border-[#b9dcf7] bg-gradient-to-b from-[#eef7ff] to-[#dfefff] flex flex-col shrink-0 font-bold leading-none`}>
      <span className="text-[#e11d48]">PDF</span>
      <span className="mt-auto text-[#1e4fa3] whitespace-nowrap">ABG 01</span>
      <span className={`mt-1 bg-[#3b82f6] rounded ${small ? 'h-0.5' : 'h-1'}`} />
      <span className={`mt-0.5 w-2/3 bg-[#93c5fd] rounded ${small ? 'h-px' : 'h-0.5'}`} />
    </span>
  );
}

function GuideList({ title, count, saved, onToggleSaved, onOpen }) {
  return (
    <div className="mt-4 grid lg:grid-cols-[minmax(0,2.09fr)_minmax(0,1fr)] gap-5 items-start">
      <section className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className={`flex items-center gap-2 ${SECTION_TITLE}`}>{title} <span className="px-2.5 py-0.5 rounded-full bg-[#dfeaff] text-[#0058be] text-[11px] leading-4 font-semibold tracking-normal whitespace-nowrap">{count} guides</span></h2>
          <span className="text-[12px] text-[#94a3b8]">Synced across mobile and desktop</span>
        </div>
        <ul className="mt-3 space-y-2.5">
          {GUIDES.map((g) => {
            const isSaved = saved.includes(g.id);
            return (
              <li key={g.id} className={`${CARD} border border-[#e3ecf6] p-3 md:px-4 flex flex-col sm:flex-row sm:items-center gap-3`}>
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <PdfThumb />
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2 text-[12px] leading-4 text-[#475569]"><span className={`px-2 rounded font-semibold text-[10px] leading-[18px] ${g.tag}`}>{g.category}</span><span aria-hidden="true" className="w-1 h-1 rounded-full bg-[#cbd5e1]" />{g.topic}</p>
                    <h3 className="mt-0.5 text-[14px] leading-5 font-semibold">{g.title}</h3>
                    <p className="flex flex-wrap items-center gap-x-2.5 text-[12px] leading-[17px] text-[#64748b]"><span className={`flex items-center gap-1.5 ${g.id === 'abg' ? 'text-[#0062cc]' : 'text-[#334155]'}`}><Clock className="w-3 h-3" /> {g.opened}</span><span aria-hidden="true" className="w-1 h-1 rounded-full bg-[#64748b]" />{g.pages} Pages</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <button type="button" aria-pressed={isSaved} aria-label={`${isSaved ? 'Unsave' : 'Save'} ${g.title}`} onClick={() => onToggleSaved(g.id)} className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 cursor-pointer ${isSaved ? 'bg-[#e8fbf1] border-[#a7e8c8] text-[#059669]' : 'bg-[#f8fafc] border-[#e2e8f0] text-[#475569]'}`}>
                    {isSaved ? <Check className="w-4 h-4" /> : <BookmarkPlus className="w-4 h-4" />}
                  </button>
                  <button type="button" onClick={() => onOpen(g.title)} className="flex-1 sm:flex-none h-8 px-3.5 rounded-[10px] bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-[12px] font-semibold flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer">Open PDF <ExternalLink className="w-3.5 h-3.5" /></button>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <aside className={`${CARD} border border-[#e3ecf6] p-4`}>
        <div className="flex items-center gap-3">
          <PdfThumb />
          <div><h2 className="text-[14px] leading-5 font-bold">Offline Clinical Bundle</h2><p className="text-[12px] leading-[17px] text-[#64748b]">2025 Comprehensive NCLEX-RN</p></div>
        </div>
        <p className="mt-3 text-[12px] leading-[18px] text-[#475569]">Download consolidated PDF notes covering pharmacology, ECG telemetry algorithms, and electrolyte imbalances.</p>
        <p className="mt-3 h-9 px-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] flex items-center justify-between gap-2 text-[12px] font-medium"><span className="truncate">Pocket_Reference_v4.pdf</span><span className="text-[11px] text-[#64748b] whitespace-nowrap">85 MB</span></p>
        <button type="button" onClick={() => onOpen('Pocket_Reference_v4.pdf')} className="mt-2.5 w-full h-9 rounded-xl bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[13px] font-semibold flex items-center justify-center gap-2 cursor-pointer">Open PDF <ExternalLink className="w-3.5 h-3.5" /></button>
      </aside>
    </div>
  );
}

export default function StudyGuidesPage({ nav }) {
  const [tab, setTab] = useState('categories');
  const [savedByTab, setSavedByTab] = useState({ recent: ['abg', 'cardiac'], saved: GUIDES.map((g) => g.id) });
  const [notice, showNotice] = useNotice();

  const openGuide = (title) => showNotice(`${title} isn’t available to open yet.`);
  const toggleSaved = (id) =>
    setSavedByTab((all) => ({
      ...all,
      [tab]: all[tab].includes(id) ? all[tab].filter((x) => x !== id) : [...all[tab], id],
    }));

  return (
    <StudentPageShell activeNav="Learn" nav={nav} notice={notice}>
      <main className={`${CONTAINER} ${WORD_GAP} pt-4`}>
        <h1 className="text-[22px] leading-7 md:text-[24px] md:leading-8 font-bold tracking-[-0.02em]">Study guides</h1>
        <p className="mt-0.5 text-[13px] md:text-[14px] leading-5 text-pretty text-[#45464d]">Browse nursing categories, jump back into recently opened guides, and keep saved PDFs close at hand.</p>

        <div className="pb-3 border-b border-[#dfe7f0]">
          <div role="tablist" aria-label="Study guide views" className="mt-3 w-full sm:w-max flex p-1 gap-0.5 sm:gap-1 rounded-2xl bg-[#e9eef6]">
            {TABS.map(({ id, label, count }) => {
              const isActive = tab === id;
              return (
                <button key={id} type="button" role="tab" aria-selected={isActive} onClick={() => setTab(id)} className={`flex-1 sm:flex-none min-h-8 px-1.5 sm:px-4 rounded-xl text-[12px] sm:text-[13px] leading-4 font-medium flex items-center justify-center gap-1 sm:gap-2 cursor-pointer ${isActive ? 'bg-[#2563eb] text-white shadow-sm' : 'text-[#475569] hover:bg-white/60'}`}>
                  {label}
                  {count && <span className={`px-1.5 sm:px-2 rounded-full text-[10px] leading-4 ${isActive ? 'bg-white/25' : 'bg-[#d4dde8]'}`}>{count}</span>}
                </button>
              );
            })}
          </div>
        </div>

        {tab === 'categories' && (
          <div className="mt-4 grid lg:grid-cols-[minmax(0,2.09fr)_minmax(0,1fr)] gap-5 items-start">
            <section className="min-w-0">
              <h2 className={`flex flex-wrap items-center gap-2 ${SECTION_TITLE}`}>Browse categories <span className="px-2.5 py-0.5 rounded-full bg-[#dfeaff] text-[#0058be] text-[11px] leading-4 font-bold tracking-normal">4 Specialties</span></h2>
              <div className="mt-3 grid sm:grid-cols-2 gap-3">
                {CATEGORIES.map(([Icon, name, count, topics]) => (
                  <article key={name} className={`${CARD} p-4 flex flex-col justify-between gap-3`}>
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 shrink-0" />
                      <div className="flex-1 min-w-0"><h3 className="text-[14px] leading-5 font-semibold">{name}</h3><p className="text-[12px] leading-[17px] text-[#45464d]">{count} PDF guides</p></div>
                      <button type="button" aria-label={`Open ${name} guides`} onClick={() => showNotice(`${name} guides aren’t available yet.`)} className="w-8 h-8 rounded-full bg-[#eff4ff] hover:bg-[#dfeaff] flex items-center justify-center shrink-0 cursor-pointer"><ArrowRight className="w-4 h-4" /></button>
                    </div>
                    <ul className="flex flex-wrap gap-1.5">{topics.map((t) => <li key={t} className="px-2.5 rounded-full bg-[#e5eeff] text-[11px] leading-[22px] text-[#334155] whitespace-nowrap">{t}</li>)}</ul>
                  </article>
                ))}
              </div>
            </section>

            <aside className={`${CARD} p-4`}>
              <div className="flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-1.5 text-[14px] leading-5 font-bold"><Clock className="w-4 h-4 text-[#0058be]" /> Recently opened</h2>
                <button type="button" onClick={() => setTab('recent')} className="text-[12px] font-semibold text-[#0058be] cursor-pointer">View all</button>
              </div>
              <ul className="mt-3 space-y-2">
                {RECENT_SUMMARY.map(([title, category, pages]) => (
                  <li key={title}>
                    <button type="button" onClick={() => openGuide(title)} className="w-full min-h-[60px] p-2 pr-4 rounded-[30px] bg-[#eff4ff] hover:bg-[#e2ebff] flex items-center gap-3 text-left cursor-pointer">
                      <span className="w-11 h-11 rounded-full bg-white flex items-center justify-center shrink-0"><PdfThumb small /></span>
                      <span className="flex-1 min-w-0"><span className="block text-[13px] leading-[18px] font-semibold">{title}</span><span className="block mt-0.5 text-[11px] leading-4 font-medium text-[#45464d]">{category} &nbsp;•&nbsp; {pages} Pages</span></span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        )}
        {tab === 'recent' && <GuideList title="Recently opened" count={4} saved={savedByTab.recent} onToggleSaved={toggleSaved} onOpen={openGuide} />}
        {tab === 'saved' && <GuideList title="Saved guides" count={11} saved={savedByTab.saved} onToggleSaved={toggleSaved} onOpen={openGuide} />}
      </main>
    </StudentPageShell>
  );
}
