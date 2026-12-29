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

const CARD = 'bg-white rounded-2xl shadow-[0_1px_3px_rgba(11,28,48,0.05)]';

function PdfThumb({ small = false }) {
  return (
    <span aria-hidden="true" className={`${small ? 'w-[30px] h-[38px] p-1 rounded text-[5px]' : 'w-16 h-20 p-2.5 rounded-xl text-[10px]'} border border-[#b9dcf7] bg-gradient-to-b from-[#eef7ff] to-[#dfefff] flex flex-col shrink-0 font-bold leading-none`}>
      <span className="text-[#e11d48]">PDF</span>
      <span className="mt-auto text-[#1e4fa3] whitespace-nowrap">ABG 01</span>
      <span className={`mt-1 bg-[#3b82f6] rounded ${small ? 'h-0.5' : 'h-1'}`} />
      <span className={`mt-0.5 w-2/3 bg-[#93c5fd] rounded ${small ? 'h-px' : 'h-0.5'}`} />
    </span>
  );
}

function GuideList({ title, count, saved, onToggleSaved, onOpen }) {
  return (
    <div className="mt-7 grid lg:grid-cols-[minmax(0,2.09fr)_minmax(0,1fr)] gap-8 items-start">
      <section className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2.5 text-[20px] leading-7 font-semibold">{title} <span className="px-2.5 py-0.5 rounded-full bg-[#dfeaff] text-[#0058be] text-[12px] leading-4 font-semibold">{count} guides</span></h2>
          <span className="text-[12px] text-[#94a3b8]">Synced across mobile and desktop</span>
        </div>
        <ul className="mt-4 space-y-4">
          {GUIDES.map((g) => {
            const isSaved = saved.includes(g.id);
            return (
              <li key={g.id} className={`${CARD} border border-[#e3ecf6] p-4 md:p-5 flex flex-col sm:flex-row sm:items-center gap-4`}>
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <PdfThumb />
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2.5 text-[13px] leading-5 text-[#475569]"><span className={`px-2 rounded font-semibold text-[12px] leading-5 ${g.tag}`}>{g.category}</span><span aria-hidden="true" className="w-1 h-1 rounded-full bg-[#cbd5e1]" />{g.topic}</p>
                    <h3 className="mt-1 text-[17px] md:text-[18px] leading-7 font-semibold">{g.title}</h3>
                    <p className="flex flex-wrap items-center gap-x-3 text-[13px] leading-5 text-[#64748b]"><span className={`flex items-center gap-1.5 ${g.id === 'abg' ? 'text-[#0062cc]' : 'text-[#334155]'}`}><Clock className="w-3 h-3" /> {g.opened}</span><span aria-hidden="true" className="w-1 h-1 rounded-full bg-[#64748b]" />{g.pages} Pages</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button type="button" aria-pressed={isSaved} aria-label={`${isSaved ? 'Unsave' : 'Save'} ${g.title}`} onClick={() => onToggleSaved(g.id)} className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 cursor-pointer ${isSaved ? 'bg-[#e8fbf1] border-[#a7e8c8] text-[#059669]' : 'bg-[#f8fafc] border-[#e2e8f0] text-[#475569]'}`}>
                    {isSaved ? <Check className="w-[18px] h-[18px]" /> : <BookmarkPlus className="w-[18px] h-[18px]" />}
                  </button>
                  <button type="button" onClick={() => onOpen(g.title)} className="flex-1 sm:flex-none h-9 sm:h-8 px-4 rounded-[10px] bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-[13px] font-semibold flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer">Open PDF <ExternalLink className="w-3.5 h-3.5" /></button>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <aside className={`${CARD} border border-[#e3ecf6] p-6`}>
        <div className="flex items-center gap-3">
          <PdfThumb />
          <div><h2 className="text-[16px] leading-6 font-semibold">Offline Clinical Bundle</h2><p className="text-[13px] text-[#64748b]">2025 Comprehensive NCLEX-RN</p></div>
        </div>
        <p className="mt-4 text-[12.5px] leading-5 text-[#475569]">Download consolidated PDF notes covering pharmacology, ECG telemetry algorithms, and electrolyte imbalances.</p>
        <p className="mt-4 h-[42px] px-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] flex items-center justify-between gap-2 text-[12.5px] font-medium"><span className="truncate">Pocket_Reference_v4.pdf</span><span className="text-[11.5px] text-[#64748b] whitespace-nowrap">85 MB</span></p>
        <button type="button" onClick={() => onOpen('Pocket_Reference_v4.pdf')} className="mt-4 w-full h-9 rounded-xl bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[13px] font-semibold flex items-center justify-center gap-2 cursor-pointer">Open PDF <ExternalLink className="w-3.5 h-3.5" /></button>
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
      <main className={`${CONTAINER} pt-6 md:pt-8`}>
        <h1 className="text-[30px] md:text-[36px] leading-[1.35] font-bold tracking-[-0.02em]">Study guides</h1>
        <p className="mt-2 text-[15px] md:text-[16px] leading-6 text-[#45464d]">Browse nursing categories, jump back into recently opened guides, and keep saved PDFs close at hand.</p>

        <div className="pb-4 border-b border-[#dfe7f0]">
          <div role="tablist" aria-label="Study guide views" className="mt-5 w-full sm:w-max flex p-1.5 gap-0.5 sm:gap-1 rounded-2xl bg-[#e9eef6]">
            {TABS.map(({ id, label, count }) => {
              const isActive = tab === id;
              return (
                <button key={id} type="button" role="tab" aria-selected={isActive} onClick={() => setTab(id)} className={`flex-1 sm:flex-none min-h-10 px-1.5 sm:px-5 rounded-xl text-[12.5px] sm:text-[14px] leading-4 font-medium flex items-center justify-center gap-1 sm:gap-2 cursor-pointer ${isActive ? 'bg-[#2563eb] text-white shadow-sm' : 'text-[#475569] hover:bg-white/60'}`}>
                  {label}
                  {count && <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[11px] leading-4 ${isActive ? 'bg-white/25' : 'bg-[#d4dde8]'}`}>{count}</span>}
                </button>
              );
            })}
          </div>
        </div>

        {tab === 'categories' && (
          <div className="mt-5 grid lg:grid-cols-[minmax(0,2.09fr)_minmax(0,1fr)] gap-8 items-start">
            <section className="min-w-0">
              <h2 className="flex flex-wrap items-center gap-3 text-[24px] md:text-[28px] leading-9 font-bold tracking-[-0.02em]">Browse categories <span className="px-2.5 py-0.5 rounded-full bg-[#dfeaff] text-[#0058be] text-[11px] leading-4 font-bold tracking-normal">4 Specialties</span></h2>
              <div className="mt-6 grid sm:grid-cols-2 gap-5">
                {CATEGORIES.map(([Icon, name, count, topics]) => (
                  <article key={name} className={`${CARD} p-6 min-h-[146px] flex flex-col justify-between gap-5`}>
                    <div className="flex items-center gap-4">
                      <Icon className="w-6 h-6 shrink-0" />
                      <div className="flex-1 min-w-0"><h3 className="text-[17px] leading-6 font-semibold">{name}</h3><p className="text-[14px] leading-5 text-[#45464d]">{count} PDF guides</p></div>
                      <button type="button" aria-label={`Open ${name} guides`} onClick={() => showNotice(`${name} guides aren’t available yet.`)} className="w-9 h-9 rounded-full bg-[#eff4ff] hover:bg-[#dfeaff] flex items-center justify-center shrink-0 cursor-pointer"><ArrowRight className="w-[18px] h-[18px]" /></button>
                    </div>
                    <ul className="flex flex-wrap gap-1.5">{topics.map((t) => <li key={t} className="px-2.5 rounded-full bg-[#e5eeff] text-[11.5px] leading-[25px] text-[#334155] whitespace-nowrap">{t}</li>)}</ul>
                  </article>
                ))}
              </div>
            </section>

            <aside className={`${CARD} p-5 md:p-6`}>
              <div className="flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 text-[17px] leading-6 font-semibold"><Clock className="w-5 h-5 text-[#0058be]" /> Recently opened</h2>
                <button type="button" onClick={() => setTab('recent')} className="text-[12px] font-semibold text-[#0058be] cursor-pointer">View all</button>
              </div>
              <ul className="mt-4 space-y-3">
                {RECENT_SUMMARY.map(([title, category, pages]) => (
                  <li key={title}>
                    <button type="button" onClick={() => openGuide(title)} className="w-full min-h-[84px] p-3.5 pr-5 rounded-[42px] bg-[#eff4ff] hover:bg-[#e2ebff] flex items-center gap-3 text-left cursor-pointer">
                      <span className="w-[52px] h-[56px] rounded-3xl bg-white flex items-center justify-center shrink-0"><PdfThumb small /></span>
                      <span className="flex-1 min-w-0"><span className="block text-[14px] leading-5 font-semibold">{title}</span><span className="block mt-0.5 text-[11.5px] leading-4 font-medium text-[#45464d]">{category} &nbsp;•&nbsp; {pages} Pages</span></span>
                      <ExternalLink className="w-4 h-4 self-start mt-2 shrink-0" />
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
