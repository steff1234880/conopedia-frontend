import React, { useRef, useState } from 'react';
import {
  ArrowLeft, Captions, Copy, FastForward, Maximize, Minus, Pause, Play, Plus, Rewind, Settings,
  Video, Volume2, VolumeX,
} from 'lucide-react';
import StudentPageShell, { CONTAINER, useNotice } from './StudentPageShell';
import { LessonPager, MaterialsPanel, NotesPanel } from './LessonParts';
import { CARD, LABEL, PAGE_TITLE, PANEL_TITLE, PRIMARY, WORD_GAP, currentLine, formatTime, usePlayer } from './lessonData';

const TABS = ['Video transcript', 'Notes', 'Study materials'];

const TRANSCRIPT = [
  { at: 125, tag: 'Instructor', text: 'Start with the rate, then look for regularity, and finally confirm the relationship between the P wave and the QRS.' },
  { at: 138, tag: 'Instructor', text: 'The first step in interpreting a rhythm strip is to identify the P wave, the QRS complex, and the T wave.' },
  { at: 151, tag: 'Instructor', text: 'If the rhythm is irregular, check for atrial fibrillation or other patterns that may affect your interpretation.' },
  { at: 195, tag: 'Clinical Pearl', text: 'Always verify lead placement and check for artifact before diagnosing ventricular tachycardia or flutter.' },
];

const INITIAL_NOTES = [
  { id: 1, at: 138, tag: 'Key concept', text: 'P waves are usually upright in lead II and inverted in lead aVR.' },
  { id: 2, at: 102, tag: 'Question', text: 'What happens if the PR interval becomes irregular?' },
];

const CONTROL = 'p-1 text-white/85 hover:text-white cursor-pointer';

function VideoPlayer({ player, caption, showNotice }) {
  const frameRef = useRef(null);
  const [captions, setCaptions] = useState(false);
  const { time, duration, playing, speed, muted } = player;
  const percent = (time / duration) * 100;

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else frameRef.current?.requestFullscreen?.().catch(() => showNotice('Fullscreen isn’t supported here.'));
  };

  return (
    <div ref={frameRef} className="flex flex-col rounded-2xl overflow-hidden bg-[#020617] text-white shadow-[0_10px_30px_rgba(15,23,42,0.14)]">
      <div className="relative flex-1 aspect-[5/3] flex items-center justify-center bg-[#010a05]">
        {!playing && (
          <button type="button" aria-label="Play video" onClick={player.toggle} className="w-14 h-14 rounded-full border border-white/25 bg-[#0b1226] hover:bg-[#16204a] flex items-center justify-center cursor-pointer"><Play className="w-5 h-5 ml-0.5 fill-current" /></button>
        )}
        {captions && <p className="absolute bottom-3 inset-x-4 text-center text-[13px] leading-5"><span className="px-2 py-0.5 rounded bg-black/80 box-decoration-clone">{caption}</span></p>}
      </div>
      <div className="border-t border-white/10 px-4 pt-3 pb-3">
        <input
          type="range"
          aria-label="Seek video"
          aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`}
          min={0}
          max={duration}
          value={time}
          onChange={(e) => player.seek(Number(e.target.value))}
          style={{ background: `linear-gradient(to right, #0070f3 ${percent}%, #1e293b ${percent}%)` }}
          className="block w-full h-1.5 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#0070f3]"
        />
        <div className="mt-2.5 flex items-center gap-2 sm:gap-3">
          <button type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={player.toggle} className={CONTROL}>{playing ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}</button>
          <button type="button" aria-label="Back 10 seconds" onClick={() => player.seek(time - 10)} className={CONTROL}><Rewind className="w-4 h-4" /></button>
          <button type="button" aria-label="Forward 10 seconds" onClick={() => player.seek(time + 10)} className={CONTROL}><FastForward className="w-4 h-4" /></button>
          <button type="button" aria-label={muted ? 'Unmute' : 'Mute'} onClick={player.toggleMuted} className={CONTROL}>{muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}</button>
          <span className="font-mono text-[12px] whitespace-nowrap">{formatTime(time)} <span className="text-white/60">/ {formatTime(duration)}</span></span>
          <span className="ml-auto flex items-center gap-1.5 sm:gap-2.5">
            <button type="button" aria-label={`Playback speed ${speed}x`} onClick={player.nextSpeed} className="h-6 px-2 rounded bg-[#1e293b] hover:bg-[#334155] text-[11px] font-medium cursor-pointer">{speed === 1 ? '1.0' : speed}×</button>
            <button type="button" aria-label="Captions" aria-pressed={captions} onClick={() => setCaptions(!captions)} className={`${CONTROL} ${captions ? '!text-[#5cb8ff]' : ''}`}><Captions className="w-4 h-4" /></button>
            <button type="button" aria-label="Video settings" onClick={() => showNotice('Video settings aren’t available yet.')} className={`${CONTROL} hidden sm:block`}><Settings className="w-4 h-4" /></button>
            <button type="button" aria-label="Toggle fullscreen" onClick={toggleFullscreen} className={CONTROL}><Maximize className="w-4 h-4" /></button>
          </span>
        </div>
      </div>
    </div>
  );
}

function TranscriptPanel({ current, onSeek, showNotice }) {
  const [isFull, setIsFull] = useState(false);
  // The line being spoken stays on top, as in the design.
  const lines = [current, ...TRANSCRIPT.filter((line) => line !== current)];

  const copy = () => {
    const text = TRANSCRIPT.map((line) => `${formatTime(line.at)} ${line.text}`).join('\n');
    Promise.resolve(navigator.clipboard?.writeText(text) ?? Promise.reject())
      .then(() => showNotice('Transcript copied.'), () => showNotice('Couldn’t copy the transcript.'));
  };

  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <h2 className={PANEL_TITLE}>Video transcript</h2>
        <button type="button" onClick={copy} className="flex items-center gap-1 text-[12px] font-semibold text-[#0062cc] cursor-pointer"><Copy className="w-3.5 h-3.5" /> Copy</button>
      </div>
      <p className="text-[12px] leading-4 text-[#64748b]">Read along with the current lesson</p>
      <ol tabIndex={0} aria-label="Transcript" className={`mt-2.5 space-y-2 ${isFull ? '' : 'max-h-[330px] overflow-y-auto'}`}>
        {lines.map((line) => {
          const isCurrent = line === current;
          return (
            <li key={line.at}>
              <button type="button" onClick={() => onSeek(line.at)} className={`w-full rounded-xl p-3 text-left cursor-pointer ${isCurrent ? 'border-2 border-[#0070f3] bg-[#f3f9ff]' : 'border border-[#e8eef5] hover:bg-[#f8fbff]'}`}>
                <span className="flex items-center justify-between gap-2 text-[11px] leading-4">
                  <span className={`font-mono ${isCurrent ? 'px-1.5 rounded bg-[#dff0ff] text-[#0062cc] font-semibold' : 'text-[#475569]'}`}>{formatTime(line.at)}</span>
                  {isCurrent
                    ? <span className="px-2 py-0.5 rounded-full bg-[#0070f3] text-white font-semibold">• Now playing</span>
                    : <span className={line.tag === 'Clinical Pearl' ? 'px-1.5 py-0.5 rounded bg-[#faf0ff] text-[#7e22ce] font-semibold' : 'text-[#64748b]'}>{line.tag}</span>}
                </span>
                <span className={`mt-1 block text-[13px] leading-[18px] ${isCurrent ? 'font-semibold' : 'text-[#334155]'}`}>“{line.text}”</span>
              </button>
            </li>
          );
        })}
      </ol>
      <button type="button" aria-expanded={isFull} onClick={() => setIsFull(!isFull)} className={`${PRIMARY} mt-3 w-full h-9 rounded-xl flex items-center justify-center gap-1.5`}>
        {isFull ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />} {isFull ? 'Collapse transcript' : 'Open full transcript'}
      </button>
    </>
  );
}

export default function VideoLessonPage({ nav, onBack, onOpenItem }) {
  const player = usePlayer(484, 138);
  const [tab, setTab] = useState(TABS[0]);
  const [notes, setNotes] = useState(INITIAL_NOTES);
  const [notice, showNotice] = useNotice();
  const current = currentLine(TRANSCRIPT, player.time);

  return (
    <StudentPageShell activeNav="Learn" nav={nav} notice={notice}>
      <main className={`${CONTAINER} ${WORD_GAP} pt-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button type="button" onClick={onBack} aria-label="Back to lesson" className="w-9 h-9 rounded-full bg-white shadow-[0_1px_4px_rgba(15,23,42,0.10)] flex items-center justify-center shrink-0 cursor-pointer"><ArrowLeft className="w-4 h-4" /></button>
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] leading-4 text-[#0058be]">
                <span className={`flex items-center gap-1 px-2 rounded-full bg-[#dbe6ff] ${LABEL}`}><Video className="w-3 h-3" /> VIDEO LESSON · 8 MIN</span>
                Advanced Med-Surgical Nursing · Fundamentals · Lesson 1
              </p>
              <h1 className={PAGE_TITLE}>Cardiac rhythm basics</h1>
            </div>
          </div>
          <LessonPager itemId="video" onOpenItem={onOpenItem} />
        </div>

        <div className="mt-4 grid lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_370px] gap-5 items-start">
          <VideoPlayer player={player} caption={current.text} showNotice={showNotice} />
          <div className={`${CARD} min-w-0`}>
            <div className="p-2 border-b border-[#eef2f7]">
              <div role="tablist" aria-label="Lesson tools" className="p-1 rounded-xl bg-[#eff3f8] grid grid-cols-3 gap-0.5">
                {TABS.map((name) => (
                  <button key={name} type="button" role="tab" aria-selected={tab === name} aria-controls="lesson-panel" onClick={() => setTab(name)} className={`h-8 rounded-lg text-[12px] font-medium whitespace-nowrap cursor-pointer ${tab === name ? 'bg-[#0058be] text-white' : 'text-[#475569] hover:bg-white/60'}`}>{name}</button>
                ))}
              </div>
            </div>
            <section role="tabpanel" id="lesson-panel" aria-label={tab} className="p-4">
              {tab === 'Video transcript' && <TranscriptPanel current={current} onSeek={player.seek} showNotice={showNotice} />}
              {tab === 'Notes' && <NotesPanel notes={notes} time={player.time} onAdd={(note) => setNotes([note, ...notes])} />}
              {tab === 'Study materials' && <MaterialsPanel showNotice={showNotice} />}
            </section>
          </div>
        </div>
      </main>
    </StudentPageShell>
  );
}
