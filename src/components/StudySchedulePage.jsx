import React, { useState } from 'react';
import {
  Bell,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Plus,
  Edit3,
  Trash2,
  X,
  BookOpen,
} from 'lucide-react';
import canopediaWordmark from '../assets/canopedia-wordmark.png';
import userAvatar from '../assets/user-avatar.png';
import { MobileTopHeader, MobileBottomNav } from './MobileNavigation';

const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const INITIAL_SESSIONS = [
  {
    id: 's-1',
    day: 'Monday',
    subject: 'Cardiology',
    topic: 'ECG Interpretation & Dysrhythmias',
    time: '09:00 AM',
    duration: '45 min',
  },
  {
    id: 's-2',
    day: 'Tuesday',
    subject: 'Pharmacology',
    topic: 'High-Alert Medications & Antidotes',
    time: '11:00 AM',
    duration: '60 min',
  },
  {
    id: 's-3',
    day: 'Wednesday',
    subject: 'Critical Care',
    topic: 'ABG & Acid-Base Clinical Guide',
    time: '02:00 PM',
    duration: '45 min',
  },
  {
    id: 's-4',
    day: 'Thursday',
    subject: 'Adult Health',
    topic: 'Fluid & Electrolyte Imbalances',
    time: '10:30 AM',
    duration: '50 min',
  },
  {
    id: 's-5',
    day: 'Friday',
    subject: 'Maternal & Child',
    topic: 'APGAR Scoring & Newborn Triage',
    time: '04:00 PM',
    duration: '40 min',
  },
];

export default function StudySchedulePage({
  onNavigateHome,
  onNavigateCourses,
  onNavigatePractice,
  onNavigateLiveClasses,
  onNavigateProfile,
}) {
  const [weekOffset, setWeekOffset] = useState(0);
  const [sessions, setSessions] = useState(INITIAL_SESSIONS);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    day: 'Monday',
    subject: '',
    topic: '',
    time: '09:00 AM',
    duration: '45 min',
  });

  const navLinks = ['Home', 'Learn', 'Practice', 'Live Classes', 'Study Schedule'];

  const getWeekRangeLabel = (offset) => {
    const base = new Date(2026, 11, 1); // Dec 1, 2026
    const day = base.getDay();
    const diffToMon = day === 0 ? -6 : 1 - day;
    const monday = new Date(base);
    monday.setDate(base.getDate() + diffToMon + offset * 7);
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    const fmt = (d) =>
      d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return `${fmt(monday)} – ${fmt(sunday)}, ${sunday.getFullYear()}`;
  };

  const openAddModal = (defaultDay = 'Monday') => {
    setEditingId(null);
    setFormData({
      day: defaultDay,
      subject: '',
      topic: '',
      time: '09:00 AM',
      duration: '45 min',
    });
    setModalOpen(true);
  };

  const openEditModal = (session) => {
    setEditingId(session.id);
    setFormData({
      day: session.day,
      subject: session.subject,
      topic: session.topic,
      time: session.time,
      duration: session.duration,
    });
    setModalOpen(true);
  };

  const handleSaveSession = (e) => {
    e.preventDefault();
    if (!formData.subject.trim() || !formData.topic.trim()) return;
    if (editingId) {
      setSessions((prev) =>
        prev.map((s) => (s.id === editingId ? { ...s, ...formData } : s))
      );
    } else {
      setSessions((prev) => [
        ...prev,
        { id: `s-${Date.now()}`, ...formData },
      ]);
    }
    setModalOpen(false);
  };

  const handleDeleteSession = (id) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  };

  const todayName = 'Tuesday';
  const todaysSessions = sessions.filter((s) => s.day === todayName);
  const upcomingSessions = sessions.filter((s) => s.day !== todayName);

  return (
    <div className="min-h-screen w-full bg-[#f5f8fb] md:bg-[#f8fafc] text-[#1e2733] font-sans selection:bg-[#006ee6] selection:text-white pb-28 md:pb-20">
      <MobileTopHeader onNavigateHome={onNavigateHome} onNavigateProfile={onNavigateProfile} />

      {/* Desktop Top Navigation */}
      <header className="hidden md:flex sticky top-0 z-40 w-full bg-white border-b border-[#eef2f6] px-4 sm:px-8 lg:px-12 py-3 items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center cursor-pointer" onClick={onNavigateHome}>
            <img
              src={canopediaWordmark}
              alt="Canopedia"
              className="h-5.5 w-auto object-contain"
            />
          </div>

          <nav className="hidden md:flex items-center gap-1.5 sm:gap-2">
            {navLinks.map((link) => {
              const isActive = link === 'Study Schedule';
              return (
                <button
                  key={link}
                  type="button"
                  onClick={() => {
                    if (link === 'Home' && onNavigateHome) onNavigateHome();
                    if (link === 'Learn' && onNavigateCourses) onNavigateCourses();
                    if (link === 'Practice' && onNavigatePractice) onNavigatePractice();
                    if (link === 'Live Classes' && onNavigateLiveClasses) onNavigateLiveClasses();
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
      <main className="w-full md:w-[92%] max-w-[1560px] mx-auto px-5 sm:px-6 lg:px-6 pt-3 md:pt-7 space-y-6">
        {/* Title & Add Button */}
        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-[28px] font-bold text-[#0f172a] tracking-tight">
              Study Schedule
            </h1>
            <p className="text-xs sm:text-[13px] text-[#64748b]">
              Plan your weekly NCLEX-RN study blocks, track daily goals, and stay exam-ready.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openAddModal('Monday')}
            className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-[#006ee6] hover:bg-[#0058c9] text-white text-xs font-semibold flex items-center gap-2 shadow-xs cursor-pointer transition"
          >
            <Plus className="w-4 h-4" />
            <span>Add Study Session</span>
          </button>
        </section>

        {/* Weekly Calendar View (Monday–Sunday) */}
        <section className="rounded-3xl bg-white border border-[#e6eef8] p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#eef6ff] text-[#006ee6] flex items-center justify-center">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-bold text-[#0f172a]">Weekly Calendar</h2>
                <p className="text-[11px] text-[#64748b]">{getWeekRangeLabel(weekOffset)}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setWeekOffset((w) => w - 1)}
                className="px-3 py-1.5 rounded-full bg-[#f8fafc] border border-[#e2e8f0] hover:bg-[#f1f5f9] text-xs font-semibold text-[#334155] flex items-center gap-1 cursor-pointer transition"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Previous Week</span>
              </button>
              <button
                type="button"
                onClick={() => setWeekOffset((w) => w + 1)}
                className="px-3 py-1.5 rounded-full bg-[#f8fafc] border border-[#e2e8f0] hover:bg-[#f1f5f9] text-xs font-semibold text-[#334155] flex items-center gap-1 cursor-pointer transition"
              >
                <span>Next Week</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
            {DAYS_OF_WEEK.map((day) => {
              const daySessions = sessions.filter((s) => s.day === day);
              const isToday = day === todayName && weekOffset === 0;
              return (
                <div
                  key={day}
                  className={`rounded-2xl border p-3.5 flex flex-col gap-2.5 min-h-[150px] text-left ${
                    isToday
                      ? 'bg-[#f4f9ff] border-[#bfd9ff]'
                      : 'bg-[#f8fafc] border-[#edf2f7]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-bold ${
                        isToday ? 'text-[#006ee6]' : 'text-[#0f172a]'
                      }`}
                    >
                      {day.slice(0, 3)}
                    </span>
                    <button
                      type="button"
                      onClick={() => openAddModal(day)}
                      aria-label={`Add session on ${day}`}
                      className="p-1 rounded-lg hover:bg-white text-[#64748b] hover:text-[#006ee6] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {daySessions.length === 0 ? (
                    <p className="text-[11px] text-[#94a3b8] mt-2">No sessions</p>
                  ) : (
                    <div className="space-y-2">
                      {daySessions.map((s) => (
                        <div
                          key={s.id}
                          className="rounded-xl bg-white border border-[#e2e8f0] p-2.5 space-y-1 shadow-2xs"
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="px-2 py-0.5 rounded-full bg-[#eef6ff] text-[#006ee6] text-[9.5px] font-bold">
                              {s.subject}
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => openEditModal(s)}
                                aria-label="Edit session"
                                className="p-0.5 text-[#64748b] hover:text-[#006ee6] cursor-pointer"
                              >
                                <Edit3 className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteSession(s.id)}
                                aria-label="Delete session"
                                className="p-0.5 text-[#64748b] hover:text-[#dc2626] cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                          <p className="text-[11.5px] font-semibold text-[#0f172a] leading-snug">
                            {s.topic}
                          </p>
                          <div className="flex items-center gap-1.5 text-[10px] text-[#64748b]">
                            <Clock className="w-3 h-3" />
                            <span>
                              {s.time} · {s.duration}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Lower Grid: Today's Schedule + Upcoming Study Sessions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
          {/* Today's Schedule */}
          <section className="lg:col-span-5 rounded-3xl bg-white border border-[#e6eef8] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm sm:text-base font-bold text-[#0f172a]">
                Today&apos;s Schedule
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-[#eef6ff] text-[#006ee6] text-[10.5px] font-bold">
                {todayName}
              </span>
            </div>

            {todaysSessions.length === 0 ? (
              <p className="text-xs text-[#64748b] py-4">
                No study sessions scheduled for today.
              </p>
            ) : (
              <div className="space-y-3">
                {todaysSessions.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-2xl bg-[#f8fafc] border border-[#e2e8f0] p-4 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <span className="inline-block px-2 py-0.5 rounded-full bg-[#eef6ff] text-[#006ee6] text-[10px] font-bold">
                        {s.subject}
                      </span>
                      <h3 className="text-xs sm:text-[13px] font-bold text-[#0f172a]">
                        {s.topic}
                      </h3>
                      <p className="text-[11px] text-[#64748b] flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#006ee6]" />
                        <span>
                          {s.time} · {s.duration}
                        </span>
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(s)}
                        className="p-1.5 rounded-lg bg-white border border-[#e2e8f0] text-[#475569] hover:text-[#006ee6] cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSession(s.id)}
                        className="p-1.5 rounded-lg bg-white border border-[#e2e8f0] text-[#475569] hover:text-[#dc2626] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Upcoming Study Sessions */}
          <section className="lg:col-span-7 rounded-3xl bg-white border border-[#e6eef8] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm sm:text-base font-bold text-[#0f172a]">
                Upcoming Study Sessions
              </h2>
              <span className="text-xs font-semibold text-[#64748b]">
                {upcomingSessions.length} scheduled
              </span>
            </div>

            {upcomingSessions.length === 0 ? (
              <p className="text-xs text-[#64748b] py-4">No upcoming sessions.</p>
            ) : (
              <div className="space-y-3">
                {upcomingSessions.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-2xl bg-[#f8fafc] border border-[#e2e8f0] p-4 flex items-center justify-between gap-3 flex-wrap"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#eef6ff] text-[#006ee6] flex items-center justify-center shrink-0">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[11px] font-bold text-[#006ee6]">{s.day}</span>
                          <span className="text-[#cbd5e1]">•</span>
                          <span className="text-[11px] font-semibold text-[#475569]">
                            {s.subject}
                          </span>
                        </div>
                        <h3 className="text-xs sm:text-[13.5px] font-bold text-[#0f172a]">
                          {s.topic}
                        </h3>
                        <p className="text-[11px] text-[#64748b]">
                          {s.time} · {s.duration}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(s)}
                        className="px-3 py-1.5 rounded-full bg-white border border-[#e2e8f0] text-xs font-semibold text-[#334155] hover:bg-[#f1f5f9] cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSession(s.id)}
                        className="px-3 py-1.5 rounded-full bg-white border border-[#fecaca] text-xs font-semibold text-[#dc2626] hover:bg-[#fef2f2] cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Add / Edit Study Session Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 text-left shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
              <h3 className="text-base font-bold text-[#0f172a]">
                {editingId ? 'Edit Study Session' : 'Add Study Session'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-[#94a3b8] hover:text-[#334155] hover:bg-[#f1f5f9] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSession} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">Day</label>
                <select
                  value={formData.day}
                  onChange={(e) => setFormData({ ...formData, day: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#e2e8f0] text-xs font-medium text-[#0f172a] outline-hidden focus:border-[#006ee6]"
                >
                  {DAYS_OF_WEEK.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Cardiology"
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#e2e8f0] text-xs font-medium text-[#0f172a] outline-hidden focus:border-[#006ee6]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">Topic</label>
                <input
                  type="text"
                  required
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  placeholder="e.g. ECG Interpretation"
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#e2e8f0] text-xs font-medium text-[#0f172a] outline-hidden focus:border-[#006ee6]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">Time</label>
                  <input
                    type="text"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    placeholder="09:00 AM"
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#e2e8f0] text-xs font-medium text-[#0f172a] outline-hidden focus:border-[#006ee6]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    placeholder="45 min"
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#e2e8f0] text-xs font-medium text-[#0f172a] outline-hidden focus:border-[#006ee6]"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-[#f1f5f9]">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-[#e2e8f0] text-xs font-semibold text-[#64748b] hover:bg-[#f8fafc] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#006ee6] hover:bg-[#0058c9] text-white text-xs font-semibold cursor-pointer"
                >
                  {editingId ? 'Save Changes' : 'Add Session'}
                </button>
              </div>
            </form>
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

