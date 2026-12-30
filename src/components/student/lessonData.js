import { useEffect, useState } from 'react';

// Compact type scale, same as the other student pages: 24 title, 18 section, 14 card heading,
// 13 body, 12 supporting, 10 label.
export const PAGE_TITLE = 'text-[22px] leading-7 md:text-[24px] md:leading-8 font-bold tracking-[-0.02em] text-balance';
export const SECTION_TITLE = 'text-[17px] leading-6 md:text-[18px] font-bold tracking-[-0.01em]';
export const PANEL_TITLE = 'text-[15px] leading-6 font-bold tracking-[-0.01em]';
export const LABEL = 'text-[10px] leading-4 font-bold tracking-[0.04em]';
export const CARD = 'bg-white rounded-2xl border border-[#e1eaf5] shadow-[0_1px_3px_rgba(11,28,48,0.04)]';
export const PRIMARY = 'bg-[#0070f3] hover:bg-[#0060d1] text-white text-[13px] font-semibold transition cursor-pointer';
export const WORD_GAP = '[word-spacing:1.25px] [&_button]:[word-spacing:1.25px]';

/** The five steps of the Fundamentals lesson, in order. */
export const LESSON_ITEMS = [
  { id: 'video', kind: 'Video', title: 'Cardiac rhythm basics', meta: '08 min · Watch before the quiz', length: '8 min' },
  { id: 'reading', kind: 'Reading', title: 'Assessment priorities', meta: '4 min · Core concepts', length: '4 min' },
  { id: 'audio', kind: 'Audio', title: 'Clinical cues', meta: '06 min · Listen anytime', length: '6 min' },
  { id: 'quiz', kind: 'Practice Quiz', title: 'Recognition practice', meta: '5 questions · 3 min', length: '5 Qs' },
  { id: 'assessment', kind: 'Simulation', title: 'Safe nursing actions', meta: '10 questions · 6 min', length: '6 min', locked: true },
];

export function formatTime(seconds) {
  const s = Math.floor(seconds);
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

/** The transcript line being spoken at `time`. */
export function currentLine(lines, time) {
  return lines.findLast((line) => line.at <= time) || lines[0];
}

const SPEEDS = [1, 1.25, 1.5, 2];

/** Playback clock for the lesson players. There are no media files yet, so only the time advances. */
export function usePlayer(duration, initialTime) {
  const [time, setTime] = useState(initialTime);
  const [wantsPlay, setWantsPlay] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [muted, setMuted] = useState(false);
  const playing = wantsPlay && time < duration;

  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => setTime((t) => Math.min(duration, t + speed)), 1000);
    return () => clearInterval(id);
  }, [playing, speed, duration]);

  return {
    time,
    duration,
    playing,
    speed,
    muted,
    seek: (value) => setTime(Math.max(0, Math.min(duration, value))),
    toggle: () => {
      if (!playing && time >= duration) setTime(0);
      setWantsPlay(!playing);
    },
    nextSpeed: () => setSpeed(SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]),
    toggleMuted: () => setMuted(!muted),
  };
}
