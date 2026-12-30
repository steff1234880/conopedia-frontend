import React, { useState } from 'react';
import {
  BadgeCheck, BookOpen, Headphones, LayoutGrid, NotebookPen, Pause, Play, Volume2, VolumeX,
} from 'lucide-react';
import StudentPageShell, { Breadcrumb, CONTAINER, useNotice } from './StudentPageShell';
import { LessonPager, MaterialsPanel, NotesPanel, SyllabusCard } from './LessonParts';
import { CARD, LABEL, PAGE_TITLE, WORD_GAP, currentLine, formatTime, usePlayer } from './lessonData';

const TRANSCRIPT = [
  { at: 0, text: 'Welcome back to Advanced Med-Surgical Nursing. Today we begin our deep dive into the NCSBN Clinical Judgment Measurement Model, starting squarely with Step One: Recognizing Cues at the bedside.' },
  { at: 72, text: 'Too often, novice nurses wait for late signs like frank hypotension before feeling alarm. But hemodynamic collapse does not happen instantaneously; it whispers long before it shouts.' },
  { at: 134, text: 'When you step into the room, notice the patient’s breathing pattern before you even grab the blood pressure cuff. Mild tachypnea (a respiratory rate drifting from 14 to 22 breaths per minute), subtle restlessness, and a cool periphery are your crucial early bedside cues.' },
  { at: 225, text: 'Next, let’s synthesize how to escalate these findings through structured SBAR communication before the rapid response threshold is breached...' },
];

const INITIAL_NOTES = [
  { id: 1, at: 134, tag: 'Key concept', text: 'Watch the breathing pattern before reaching for the blood pressure cuff.' },
  { id: 2, at: 134, tag: 'Key concept', text: 'Early cues: mild tachypnea, subtle restlessness, cool periphery.' },
  { id: 3, at: 72, tag: 'Reminder', text: 'Frank hypotension is a late sign.' },
];

const WAVE = [8, 14, 24, 32, 20, 32, 42, 50, 30, 0, 20, 32, 24, 36, 26, 42, 30, 18, 26, 16, 8];
const ROUND = 'rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer';

function AudioPlayer({ player, onOpenTab }) {
  const { time, duration, playing, speed, muted } = player;
  const percent = (time / duration) * 100;
  return (
    <section aria-label="Audio player" className="rounded-2xl bg-gradient-to-tr from-[#14283e] via-[#171c24] to-[#1c2a3c] text-white p-4 md:p-5 text-center shadow-[0_10px_24px_rgba(15,23,42,0.16)]">
      <span className="mx-auto w-14 h-14 rounded-full bg-[#0070f3] shadow-[0_0_24px_rgba(0,112,243,0.45)] flex items-center justify-center"><Headphones className="w-6 h-6" /></span>
      <p className={`mt-2 ${LABEL} text-[#b9d4ff]`}>{playing ? 'NOW PLAYING' : 'PAUSED'}</p>
      <h2 className="text-[16px] leading-6 font-bold">Recognizing changes at the bedside</h2>
      <p className="text-[12px] leading-4 text-white/70">Narrated by Dr. Sarah Chen, RN, CCRN-CSC · Faculty Lead</p>
      <div aria-hidden="true" className="mt-3 h-[52px] flex items-center justify-center gap-1.5">
        {WAVE.map((height, i) => <span key={i} style={{ height }} className={`w-1 rounded-full ${(i / WAVE.length) * 100 <= percent ? 'bg-[#0070f3]' : 'bg-white/25'}`} />)}
      </div>
      <input
        type="range"
        aria-label="Seek audio"
        aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`}
        min={0}
        max={duration}
        value={time}
        onChange={(e) => player.seek(Number(e.target.value))}
        style={{ background: `linear-gradient(to right, #0070f3 ${percent}%, #474d57 ${percent}%)` }}
        className="mt-3 block w-full h-2 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-1.5 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
      />
      <p className="mt-1.5 flex justify-between gap-2 text-[12px] leading-4">
        <span>{formatTime(time)}</span><span className="text-white/60 text-[11px]">Key Concept: Subtle Decompensation</span><span>-{formatTime(duration - time)}</span>
      </p>
      <div className="mt-2 grid grid-cols-[1fr_auto_1fr] items-center">
        <button type="button" aria-label={`Playback speed ${speed}x`} onClick={player.nextSpeed} className={`${ROUND} justify-self-start h-6 px-2.5 text-[11px] font-semibold`}>{speed === 1 ? '1.0' : speed}×</button>
        <div className="flex items-center gap-4">
          <button type="button" aria-label="Open notes" onClick={() => onOpenTab('Notes')} className="p-1.5 cursor-pointer"><NotebookPen className="w-5 h-5" /></button>
          <button type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={player.toggle} className="w-12 h-12 rounded-full bg-white hover:bg-[#e8f1ff] text-[#0b1c30] flex items-center justify-center cursor-pointer">{playing ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 ml-0.5 fill-current" />}</button>
          <button type="button" aria-label="Open study materials" onClick={() => onOpenTab('Study materials')} className="p-1.5 cursor-pointer"><LayoutGrid className="w-5 h-5" /></button>
        </div>
        <button type="button" aria-label={muted ? 'Unmute' : 'Mute'} onClick={player.toggleMuted} className={`${ROUND} justify-self-end w-7 h-7`}>{muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}</button>
      </div>
    </section>
  );
}

export default function AudioLessonPage({ nav, onOpenCourse, onOpenLesson, onOpenItem }) {
  const player = usePlayer(360, 134);
  const [tab, setTab] = useState('Transcript');
  const [notes, setNotes] = useState(INITIAL_NOTES);
  const [notice, showNotice] = useNotice();
  const current = currentLine(TRANSCRIPT, player.time);

  return (
    <StudentPageShell activeNav="Learn" nav={nav} notice={notice}>
      <main className={`${CONTAINER} ${WORD_GAP} pt-3`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Breadcrumb
            separator="/"
            items={[
              { label: 'Courses', onClick: nav.onNavigateCourses, icon: BookOpen },
              { label: 'Advanced Med-Surgical Nursing', onClick: onOpenCourse },
              { label: 'Lesson 1: Fundamentals', onClick: onOpenLesson },
              { label: 'Clinical cues' },
            ]}
          />
          <LessonPager itemId="audio" onOpenItem={onOpenItem} />
        </div>

        <div className="mt-3 grid lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)] gap-5 items-start">
          <div className="min-w-0">
            <div className="flex flex-wrap gap-1.5">
              <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#dbe6ff] text-[#0058be] ${LABEL}`}><Headphones className="w-3 h-3" /> AUDIO LESSON · 06 MIN</span>
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#e8effc] text-[#475569] text-[11px] leading-4 font-medium"><BadgeCheck className="w-3 h-3" /> NGN Clinical Judgment: CJMM Step 1 (Recognize Cues)</span>
            </div>
            <div className="mt-1 mb-3 flex flex-wrap items-end justify-between gap-x-3">
              <h1 className={PAGE_TITLE}>Clinical cues</h1>
              <p className="text-[12px] leading-5 text-[#64748b]">Advanced Med-Surg Nursing · Module 1</p>
            </div>

            <AudioPlayer player={player} onOpenTab={setTab} />

            <div className={`${CARD} mt-4 p-4`}>
              <div className="pb-3 border-b border-[#eef2f7]">
                <div role="tablist" aria-label="Lesson tools" className="inline-flex max-w-full p-1 rounded-full bg-[#eff4ff]">
                  {['Transcript', 'Notes', 'Study materials'].map((name) => (
                    <button key={name} type="button" role="tab" aria-selected={tab === name} aria-controls="audio-panel" onClick={() => setTab(name)} className={`h-7 px-3 rounded-full text-[12px] font-medium whitespace-nowrap cursor-pointer ${tab === name ? 'bg-[#0058be] text-white' : 'text-[#475569] hover:bg-white/60'}`}>{name}{name === 'Notes' && ` (${notes.length})`}</button>
                  ))}
                </div>
              </div>
              <section role="tabpanel" id="audio-panel" aria-label={tab} className="pt-3">
                {tab === 'Transcript' && (
                  <ol className="space-y-1.5">
                    {TRANSCRIPT.map((line) => {
                      const isCurrent = line === current;
                      return (
                        <li key={line.at}>
                          <button type="button" onClick={() => player.seek(line.at)} className={`w-full p-2.5 rounded-xl border flex items-start gap-3 text-left cursor-pointer ${isCurrent ? 'border-[#c5d8f5] bg-[#eff4ff]' : 'border-transparent hover:bg-[#f8fbff]'}`}>
                            <span className="w-11 shrink-0 text-center text-[11px] leading-[18px] font-medium text-[#475569]">
                              <span className={`block ${isCurrent ? 'rounded-full bg-[#0058be] text-white' : ''}`}>{formatTime(line.at)}</span>
                              {isCurrent && <Volume2 className="mt-1 mx-auto w-3.5 h-3.5 text-[#0058be]" />}
                            </span>
                            <span className="min-w-0">
                              <span className={`block ${LABEL} ${isCurrent ? 'text-[#0058be]' : 'text-[#64748b]'}`}>DR. SARAH CHEN · {isCurrent ? 'NOW SPEAKING' : 'CLINICAL INSTRUCTOR'}</span>
                              <span className={`block text-[13px] leading-5 ${isCurrent ? 'font-medium' : 'text-[#475569]'}`}>{line.text}</span>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                )}
                {tab === 'Notes' && <NotesPanel notes={notes} time={player.time} onAdd={(note) => setNotes([note, ...notes])} />}
                {tab === 'Study materials' && <MaterialsPanel showNotice={showNotice} />}
              </section>
            </div>
          </div>
          <SyllabusCard activeId="audio" onOpenItem={onOpenItem} />
        </div>
      </main>
    </StudentPageShell>
  );
}
