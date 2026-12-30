import React, { useRef, useState } from 'react';
import {
  ArrowLeft, BookOpen, Bookmark, Calendar, Check, ChevronUp, Clock, Maximize, Pause,
  PictureInPicture2, Play, Video, VideoOff, Volume2, VolumeX,
} from 'lucide-react';
import lectureImage from '../../assets/live-class-lecture.jpg';
import StudentPageShell, { CONTAINER, useNotice } from './StudentPageShell';

const TABS = ['Live Chat', 'Notes', 'Ask Teacher'];
const COMPLETED_TABS = ['Notes', 'Ask Teacher', 'Details'];

const INITIAL_MESSAGES = [
  { id: 1, initials: 'MR', name: 'Maya R.', time: '10:12', text: 'Could you repeat the difference between selective and non-selective beta blockers?' },
  { id: 2, initials: 'LT', name: 'Liam T.', time: '10:13', text: 'The medication table on slide 8 helped a lot — thank you!', highlighted: true },
  { id: 3, initials: 'SK', name: 'Sofia K.', time: '10:14', text: 'Is the pulse hold parameter always below 60 bpm?' },
];

const INITIAL_NOTES = `Beta blockers — key nursing checks

• Check apical pulse and blood pressure before administration.
• Hold and notify provider if HR is below ordered parameter (commonly 60 bpm).
• Non-selective agents may trigger bronchospasm in patients with asthma.
• Do not stop abruptly — taper to avoid rebound tachycardia.`;

const INITIAL_QUESTIONS = [
  { id: 1, initials: 'MR', name: 'Maya R.', time: '10:12', votes: 22, voted: true, text: 'What makes cardioselective beta blockers safer for patients with mild asthma?', reply: 'They primarily block β1 receptors at lower doses, so they have less effect on bronchial β2 receptors. We still monitor closely because selectivity decreases as the dose rises.' },
  { id: 2, initials: 'SK', name: 'Sofia K.', time: '10:14', votes: 18, voted: false, text: 'Is the pulse hold parameter always below 60 bpm?', reply: 'Use the patient’s order and facility policy. Below 60 bpm is common, but the prescribed parameter is the final guide.' },
];

// Compact type scale, same as Enroll and Checkout: 24 title, 18 section, 14 card heading,
// 13 body, 12 supporting, 10 label.
const PANEL_TITLE = 'text-[15px] leading-6 font-bold tracking-[-0.01em]';
const WORD_GAP = '[word-spacing:1.25px] [&_button]:[word-spacing:1.25px]';
const PANEL = 'bg-white rounded-2xl border border-[#e2e8f0] shadow-[0_1px_3px_rgba(15,23,42,0.06)]';
const PRIMARY = 'rounded-xl bg-[#0062cc] hover:bg-[#0054b0] text-white text-[13px] font-semibold transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed';

function currentTime() {
  return new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}

function Avatar({ children }) {
  return <span className="w-8 h-8 rounded-full bg-[#e2edf3] text-[11px] font-semibold flex items-center justify-center shrink-0">{children}</span>;
}

function VideoPlayer({ showNotice }) {
  const playerRef = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [captions, setCaptions] = useState(false);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else playerRef.current?.requestFullscreen?.().catch(() => showNotice('Fullscreen isn’t supported here.'));
  };

  return (
    <div ref={playerRef} className="relative w-full aspect-[4/3] sm:aspect-[16/9] rounded-2xl overflow-hidden bg-[#0b1120] shadow-[0_10px_30px_rgba(15,23,42,0.12)]">
      <img src={lectureImage} alt="Instructor presenting drug mechanisms and receptors to a lecture hall" className="w-full h-full object-cover object-right" />
      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 h-5 px-2.5 rounded-full bg-[#dc2626] text-white text-[10px] font-bold">
        <span className="w-1.5 h-1.5 rounded-full bg-white" /> LIVE
      </span>
      <div className="absolute inset-x-0 bottom-0 px-4 pt-4 pb-3 bg-gradient-to-t from-[#0b1120] via-[#0b1120]/85 to-[#0b1120]/50 text-white">
        <div role="progressbar" aria-label="Class progress" aria-valuenow={10} aria-valuemin={0} aria-valuemax={60} className="h-1.5 rounded-full bg-white/30 overflow-hidden">
          <div className="h-full w-[17%] bg-[#0070f3] border-r-4 border-[#fbbf24]" />
        </div>
        <div className="mt-2 flex items-center gap-2 sm:gap-3">
          <button type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(!playing)} className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer">
            {playing ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
          </button>
          <button type="button" aria-label={muted ? 'Unmute' : 'Mute'} onClick={() => setMuted(!muted)} className="p-1 cursor-pointer">
            {muted ? <VolumeX className="w-[18px] h-[18px]" /> : <Volume2 className="w-[18px] h-[18px]" />}
          </button>
          <span className="font-mono text-[12px] whitespace-nowrap">10:08 <span className="text-white/60">/ 60:00</span></span>
          <span className="hidden sm:block truncate px-2 py-0.5 rounded-md border border-white/20 bg-white/10 text-[11px]">Topic: Beta blockers and asthma</span>
          <span className="ml-auto flex items-center gap-2 sm:gap-3">
            <button type="button" aria-label="Captions" aria-pressed={captions} onClick={() => setCaptions(!captions)} className={`h-6 px-1.5 rounded border text-[11px] font-medium cursor-pointer ${captions ? 'bg-white text-[#0b1120] border-white' : 'border-white/40 bg-white/10'}`}>CC</button>
            <button type="button" aria-label="Picture in picture" onClick={() => showNotice('Picture in picture isn’t available yet.')} className="hidden sm:block p-1 cursor-pointer"><PictureInPicture2 className="w-[18px] h-[18px]" /></button>
            <button type="button" aria-label="Toggle fullscreen" onClick={toggleFullscreen} className="p-1 cursor-pointer"><Maximize className="w-[18px] h-[18px]" /></button>
          </span>
        </div>
      </div>
    </div>
  );
}

function ChatPanel({ messages, onSend }) {
  const [draft, setDraft] = useState('');
  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <h2 className={PANEL_TITLE}>Class discussion</h2>
        <span className="text-[12px] text-[#64748b]">3 new messages</span>
      </div>
      <ul aria-live="polite" className="mt-2 space-y-2 max-h-[420px] overflow-y-auto">
        {messages.map((m) => (
          <li key={m.id} className="flex gap-2.5">
            <Avatar>{m.initials}</Avatar>
            <div className={`flex-1 min-w-0 rounded-xl px-3 py-1.5 ${m.highlighted ? 'bg-[#e8f5ff]' : 'bg-[#f3f7fb]'}`}>
              <p className="flex justify-between text-[11px] leading-4"><span className="font-medium">{m.name}</span><time className="text-[#64748b]">{m.time}</time></p>
              <p className="mt-0.5 text-[13px] leading-[18px] break-words">{m.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <form
        className="mt-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (!draft.trim()) return;
          onSend(draft.trim());
          setDraft('');
        }}
      >
        <label htmlFor="class-message" className="text-[12px] text-[#475569]">Message</label>
        <div className="mt-1 flex gap-2">
          <input id="class-message" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Write to the class..." className="flex-1 min-w-0 h-9 px-3 rounded-xl border border-[#cbd5e1] text-[13px] placeholder:text-[#94a3b8] outline-none focus:border-[#0062cc] focus:ring-1 focus:ring-[#0062cc]" />
          <button type="submit" className={`${PRIMARY} h-9 px-4`}>Send</button>
        </div>
      </form>
    </>
  );
}

function NotesPanel({ notes, setNotes, savedAt, setSavedAt, hasRecording }) {
  const textareaRef = useRef(null);
  const edit = (value) => { setNotes(value); setSavedAt(''); };
  return (
    <>
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className={PANEL_TITLE}>My session notes</h2>
          <p className="text-[12px] text-[#64748b]">Private to you · Unit 6</p>
        </div>
        {savedAt && <span className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#d5f5e6] text-[#047857] text-[10px] leading-4 font-semibold"><Check className="w-3 h-3" /> SAVED</span>}
      </div>
      <div className="mt-2.5 rounded-xl border border-[#3b9ae8] bg-[#fbfdff] p-3 focus-within:ring-1 focus-within:ring-[#0062cc]">
        <textarea ref={textareaRef} aria-label="Session notes" value={notes} onChange={(e) => edit(e.target.value)} rows={12} className="w-full resize-none bg-transparent text-[13px] leading-5 outline-none" />
        {savedAt && (
          <p className="mt-2 flex items-center gap-2.5 rounded-lg bg-[#e8f5ff] px-3 py-2 text-[12px] leading-[17px]">
            <Bookmark className="w-4 h-4 text-[#0062cc] shrink-0" /> Saved at {savedAt}{hasRecording && ' · linked to 10:08 in the recording'}
          </p>
        )}
      </div>
      <div className="mt-2.5 flex items-center justify-end gap-2">
        {hasRecording && <button type="button" onClick={() => { edit(`${notes}\n[10:08] `); textareaRef.current?.focus(); }} className="mr-auto px-2 h-9 text-[13px] font-semibold text-[#0062cc] cursor-pointer">+ Add timestamp</button>}
        <button type="button" onClick={() => setSavedAt(currentTime())} className={`${PRIMARY} h-9 px-4`}>Save notes</button>
      </div>
    </>
  );
}

function AskPanel({ questions, onPost, onVote }) {
  const [draft, setDraft] = useState('');
  const ranked = [...questions].sort((a, b) => b.votes - a.votes);
  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!draft.trim()) return;
          onPost(draft.trim());
          setDraft('');
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className={PANEL_TITLE}>Ask Dr. Jenkins</h2>
          <span className="text-[12px] text-[#64748b]">Questions are public</span>
        </div>
        <label htmlFor="class-question" className="block mt-0.5 text-[12px] text-[#475569]">Your question</label>
        <input id="class-question" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ask about this topic..." className="mt-1 w-full h-9 px-3 rounded-xl border-2 border-[#0062cc] text-[13px] placeholder:text-[#94a3b8] outline-none focus:ring-2 focus:ring-[#bfdbfe]" />
        <div className="mt-2 flex items-center justify-between gap-3">
          <p className="text-[12px] leading-4 text-[#64748b] max-w-[150px]">Be specific so classmates can upvote it.</p>
          <button type="submit" className={`${PRIMARY} h-9 px-4 whitespace-nowrap`}>Post question</button>
        </div>
      </form>
      <div className="mt-3 pt-2.5 border-t border-[#eef2f7] flex items-center justify-between gap-2">
        <h3 className={PANEL_TITLE}>Top questions</h3>
        <span className="text-[12px] text-[#64748b]">Ranked by 47 learners</span>
      </div>
      <ol className="divide-y divide-[#eef2f7]">
        {ranked.map((q, i) => (
          <li key={q.id} className="py-2.5 flex gap-2">
            <button type="button" aria-pressed={q.voted} aria-label={`Upvote question from ${q.name}`} onClick={() => onVote(q.id)} className={`w-9 h-11 rounded-xl flex flex-col items-center justify-center text-[12px] font-semibold text-[#0062cc] shrink-0 cursor-pointer ${q.voted ? 'bg-[#e8f5ff]' : ''}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center ${q.voted ? 'bg-[#0062cc] text-white' : 'bg-[#e8f5ff]'}`}><ChevronUp className="w-3.5 h-3.5" /></span>
              {q.votes}
            </button>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <Avatar>{q.initials}</Avatar>
                <p className="text-[12px] leading-4"><span className="block font-medium">{q.name}</span><span className="text-[#64748b]">#{i + 1} · {q.time}</span></p>
              </div>
              <p className="mt-1.5 text-[13px] leading-[18px] break-words">{q.text}</p>
              {q.reply && (
                <div className="mt-2 rounded-xl bg-[#e8f5ff] p-2.5">
                  <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[#0062cc]"><span className="w-5 h-5 rounded-full bg-[#0062cc] text-white text-[8px] flex items-center justify-center">EJ</span> Dr. Jenkins replied</p>
                  <p className="mt-1 text-[12px] leading-[17px] text-[#334155]">{q.reply}</p>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

function NoRecording({ onBack, onOpenMaterials }) {
  return (
    <section aria-label="Class recording" className={`${PANEL} p-4 md:p-5`}>
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-[17px] leading-6 md:text-[18px] font-bold tracking-[-0.01em]"><VideoOff className="w-4 h-4 text-[#0062cc]" /> Class recording</h2>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#fef3c7] text-[#92400e] text-[10px] leading-4 font-bold"><VideoOff className="w-3 h-3" /> UNAVAILABLE</span>
      </div>
      <div className="mt-4 rounded-2xl bg-[#eff4ff] px-4 py-7 md:px-5 md:py-9">
        <span className="w-11 h-11 rounded-xl bg-white text-[#0062cc] flex items-center justify-center shadow-[0_1px_3px_rgba(15,23,42,0.06)]"><BookOpen className="w-5 h-5" /></span>
        <h3 className="mt-4 text-[15px] leading-6 font-bold tracking-[-0.01em]">No recording is available</h3>
        <p className="mt-1 max-w-[440px] text-[13px] leading-[19px] text-[#475569]">This live session wasn’t recorded. You can still revisit the verified class materials, review key pharmacology notes, practice question sets, or return to your live schedule.</p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <button type="button" onClick={onBack} className="h-9 px-4 rounded-full bg-white hover:bg-[#f8fbff] text-[13px] font-semibold text-[#0062cc] flex items-center gap-1.5 cursor-pointer"><ArrowLeft className="w-3.5 h-3.5" /> Back to classes</button>
          <button type="button" onClick={onOpenMaterials} className="h-9 px-4 rounded-full bg-[#0070f3] hover:bg-[#0060d1] text-white text-[13px] font-semibold flex items-center gap-1.5 cursor-pointer"><BookOpen className="w-3.5 h-3.5" /> Revisit Class Materials</button>
        </div>
      </div>
    </section>
  );
}

function DetailsPanel() {
  return (
    <>
      <p className="flex items-center gap-2 text-[13px] leading-5 text-[#475569]"><Calendar className="w-4 h-4 shrink-0" /> Tuesday, Oct 29 · 10:00–11:00 AM</p>
      <p className="mt-1.5 flex items-center gap-2 text-[13px] leading-5 text-[#475569]"><Clock className="w-4 h-4 shrink-0" /> Completed · 60 minute class</p>
      <div className="mt-3 flex items-center gap-2.5">
        <span className="w-9 h-9 rounded-full bg-[#dc2626] text-white text-[11px] font-semibold flex items-center justify-center shrink-0">EJ</span>
        <p className="text-[12px] leading-4"><span className="block text-[13px] leading-[18px] font-semibold">Dr. Elaine Jenkins, PhD</span><span className="text-[#64748b]">Clinical pharmacology · Course instructor</span></p>
      </div>
    </>
  );
}

/** The live classroom, or with `completed` the same class after it has ended. */
export default function LiveClassPage({ nav, completed = false, onOpenMaterials }) {
  const tabs = completed ? COMPLETED_TABS : TABS;
  const [tab, setTab] = useState(completed ? 'Details' : 'Live Chat');
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [notes, setNotes] = useState(INITIAL_NOTES);
  const [savedAt, setSavedAt] = useState('10:14');
  const [questions, setQuestions] = useState(INITIAL_QUESTIONS);
  const [notice, showNotice] = useNotice();

  const mine = (text) => ({ id: Date.now(), initials: 'AN', name: 'Ananya', time: currentTime(), text });
  const vote = (id) =>
    setQuestions((list) => list.map((q) => (q.id === id ? { ...q, voted: !q.voted, votes: q.votes + (q.voted ? -1 : 1) } : q)));

  return (
    <StudentPageShell activeNav="Live Classes" nav={nav} notice={notice}>
      <main className={`${CONTAINER} ${WORD_GAP} pt-4`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button type="button" onClick={nav.onNavigateLiveClasses} aria-label="Back to live classes" className="w-9 h-9 rounded-full bg-white shadow-[0_1px_4px_rgba(15,23,42,0.10)] flex items-center justify-center shrink-0 cursor-pointer">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h1 className="text-[20px] leading-7 md:text-[22px] font-bold tracking-[-0.02em]">Pharmacology Review Session</h1>
              <p className="text-[13px] leading-5 text-[#64748b]">NCLEX-RN essentials · Unit 6: Cardiovascular medications</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium">
            <span className="inline-flex items-center gap-1.5 h-5 px-2 rounded-full border border-[#cfe3ff] bg-[#eff6ff] text-[#0062cc] font-semibold"><span className={`w-1.5 h-1.5 rounded-full ${completed ? 'bg-[#10b981]' : 'bg-[#ef4444]'}`} /> {completed ? 'COMPLETED' : 'IN PROGRESS'}</span>
            <span className="h-5 px-2 rounded border border-[#e2e8f0] bg-[#f1f5f9] font-mono text-[10px] leading-[18px] text-[#475569]">PHRM · UNIT 6</span>
            {!completed && <><span className="inline-flex items-center gap-1.5 text-[#dc2626]"><Clock className="w-3.5 h-3.5" /> Started 8 minutes ago</span>
            <span className="inline-flex items-center gap-1.5 h-5 px-2 rounded-md border border-[#a7f3d0] bg-[#ecfdf5] text-[#047857]"><span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" /> 342 Watching</span></>}
          </div>
        </div>

        <div className="mt-4 grid lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_380px] gap-5 items-start">
          {completed ? <NoRecording onBack={nav.onNavigateLiveClasses} onOpenMaterials={onOpenMaterials} /> : <div className="min-w-0">
            <VideoPlayer showNotice={showNotice} />
            <section className={`${PANEL} mt-3 px-4 py-3`}>
              <h2 className="text-[14px] leading-5 font-semibold">Beta blockers and asthma</h2>
              <p className="mt-0.5 flex items-center gap-1.5 text-[12px] leading-5 text-[#64748b]"><Video className="w-3.5 h-3.5 shrink-0" /> Full lecture recording will be automatically available immediately after class.</p>
            </section>
          </div>}

          <div className="min-w-0 space-y-3">
            <div role="tablist" aria-label="Class tools" className={`${PANEL} p-1 grid grid-cols-3 gap-1`}>
              {tabs.map((name) => (
                <button key={name} type="button" role="tab" id={`tab-${name}`} aria-controls="class-panel" aria-selected={tab === name} onClick={() => setTab(name)} className={`h-8 rounded-xl text-[12px] font-medium transition cursor-pointer ${tab === name ? 'bg-[#0066ff] text-white' : 'text-[#334155] hover:bg-[#f1f5f9]'}`}>{name}</button>
              ))}
            </div>
            <section role="tabpanel" id="class-panel" aria-labelledby={`tab-${tab}`} className={`${PANEL} p-4`}>
              {tab === 'Live Chat' && <ChatPanel messages={messages} onSend={(text) => setMessages((list) => [...list, mine(text)])} />}
              {tab === 'Notes' && <NotesPanel notes={notes} setNotes={setNotes} savedAt={savedAt} setSavedAt={setSavedAt} hasRecording={!completed} />}
              {tab === 'Ask Teacher' && <AskPanel questions={questions} onPost={(text) => setQuestions((list) => [...list, { ...mine(text), votes: 0, voted: false }])} onVote={vote} />}
              {tab === 'Details' && <DetailsPanel />}
            </section>
          </div>
        </div>
      </main>
    </StudentPageShell>
  );
}
