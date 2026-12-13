import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import tutorAvatar from '../../assets/myspace-avatar.png';
import { tutorProfile } from './tutorMockData';
import { Modal, PrimaryButton, SecondaryButton, Field, inputClass } from './TutorUI';

/* Profile & settings (sidebar → Settings, or profile menu → Profile & settings). UI only, local state. */

const TIME_ZONES = [
  { value: 'Asia/Kolkata', label: 'Asia/Kolkata · GMT+05:30' },
  { value: 'Asia/Dubai', label: 'Asia/Dubai · GMT+04:00' },
  { value: 'Europe/London', label: 'Europe/London · GMT+00:00' },
  { value: 'America/New_York', label: 'America/New_York · GMT−05:00' },
];
const DURATIONS = ['45 minutes', '60 minutes', '90 minutes', '120 minutes'];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const HOURS = ['08:00', '10:00', '12:00', '15:00', '17:00', '18:00', '20:00', '22:00'];
const LANGUAGES = ['English', 'Hindi', 'Malayalam', 'Tamil'];
const APPEARANCES = ['Light', 'Dark', 'Match system'];
const CALENDARS = ['Google Calendar', 'Outlook Calendar', 'Apple Calendar'];

const time12 = (t) => {
  const [h, m] = t.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
};

/** "Mon–Fri" for a consecutive run, otherwise a comma list. */
function daysLabel(days) {
  const idx = DAYS.map((d, i) => (days.includes(d) ? i : -1)).filter((i) => i >= 0);
  if (!idx.length) return 'No days selected';
  const consecutive = idx.every((v, i) => i === 0 || v === idx[i - 1] + 1);
  return consecutive && idx.length > 2 ? `${DAYS[idx[0]]}–${DAYS[idx[idx.length - 1]]}` : idx.map((i) => DAYS[i]).join(', ');
}

/* ---------- rows ---------- */

function Section({ title, children }) {
  return (
    <section>
      <h2 className="mb-2 px-0.5 text-[15px] font-semibold text-[#0f172a] tracking-[-0.01em]">{title}</h2>
      <div className="bg-white rounded-xl border border-[#e8eef6] divide-y divide-[#eef2f6] overflow-hidden">{children}</div>
    </section>
  );
}

function RowText({ label, value }) {
  return (
    <span className="min-w-0 flex-1">
      <span className="block text-[12.5px] font-medium text-[#0f172a] leading-tight">{label}</span>
      <span className="block mt-0.5 text-[10.5px] text-[#64748b] truncate">{value}</span>
    </span>
  );
}

function LinkRow({ label, value, onClick }) {
  return (
    <button type="button" onClick={onClick} className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[#f9fbfe] transition cursor-pointer">
      <RowText label={label} value={value} />
      <ChevronRight className="w-4 h-4 text-[#94a3b8] shrink-0" />
    </button>
  );
}

function ToggleRow({ label, value, checked, onChange }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <RowText label={label} value={value} />
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative w-9 h-5 rounded-full shrink-0 transition cursor-pointer after:absolute after:-inset-2.5 ${checked ? 'bg-[#0a66d8]' : 'bg-[#cbd5e1]'}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-4' : ''}`} />
      </button>
    </div>
  );
}

function Select({ value, onChange, options }) {
  return (
    <select className={`${inputClass} cursor-pointer`} value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map((o) => (
        <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>
      ))}
    </select>
  );
}

function ChoiceList({ value, onChange, options, name }) {
  return (
    <div className="space-y-1.5" role="radiogroup" aria-label={name}>
      {options.map((o) => (
        <label key={o} className={`flex items-center gap-2.5 px-3 h-10 rounded-lg border cursor-pointer text-[13px] ${value === o ? 'border-[#0a66d8] bg-[#f2f7fe] text-[#0a66d8] font-medium' : 'border-[#e3eaf3] text-[#0f172a] hover:bg-[#f9fbfe]'}`}>
          <input type="radio" name={name} className="accent-[#0a66d8]" checked={value === o} onChange={() => onChange(o)} />
          {o}
        </label>
      ))}
    </div>
  );
}

/* ---------- page ---------- */

const INITIAL = {
  name: tutorProfile.fullName,
  role: tutorProfile.role,
  email: tutorProfile.email,
  phone: tutorProfile.phone,
  timezone: 'Asia/Kolkata',
  duration: '60 minutes',
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  from: '15:00',
  to: '20:00',
  language: 'English',
  appearance: 'Light',
  calendar: null,
  passwordChanged: null,
  toggles: { assignmentReminders: true, classReminders: true, submissions: true, digest: true },
};

export default function TutorSettingsPage({ notify }) {
  const [s, setS] = useState(INITIAL);
  // `edit` is the open sheet: { key, draft } — changes apply only on Save.
  const [edit, setEdit] = useState(null);
  const open = (key, draft = {}) => setEdit({ key, draft: { ...s, ...draft }, error: '' });
  const setDraft = (k) => (v) => setEdit((e) => ({ ...e, draft: { ...e.draft, [k]: v }, error: '' }));
  const close = () => setEdit(null);
  const toggle = (k) => (v) => {
    setS((x) => ({ ...x, toggles: { ...x.toggles, [k]: v } }));
    notify(v ? 'Turned on' : 'Turned off');
  };

  const save = () => {
    const d = edit.draft;
    if (edit.key === 'profile') {
      if (!d.name.trim()) return setEdit((e) => ({ ...e, error: 'Enter your name.' }));
      if (!/^\S+@\S+\.\S+$/.test(d.email)) return setEdit((e) => ({ ...e, error: 'Enter a valid email address.' }));
    }
    if (edit.key === 'password') {
      if (!d.current || !d.next) return setEdit((e) => ({ ...e, error: 'Fill in both password fields.' }));
      if (d.next.length < 8) return setEdit((e) => ({ ...e, error: 'New password must be at least 8 characters.' }));
      if (d.next !== d.confirm) return setEdit((e) => ({ ...e, error: 'New passwords don’t match.' }));
      setS((x) => ({ ...x, passwordChanged: 'Just now' }));
      close();
      return notify('Password updated (demo)');
    }
    if (edit.key === 'availability') {
      if (!d.days.length) return setEdit((e) => ({ ...e, error: 'Pick at least one day.' }));
      if (d.from >= d.to) return setEdit((e) => ({ ...e, error: 'End time must be after start time.' }));
    }
    if (edit.key === 'support') {
      if (!d.message?.trim()) return setEdit((e) => ({ ...e, error: 'Describe what you need help with.' }));
      close();
      return notify('Message sent to Canopedia support (demo)');
    }
    const { current: _c, next: _n, confirm: _f, message: _m, ...rest } = d;
    setS(rest);
    close();
    notify('Settings saved');
  };

  const tz = TIME_ZONES.find((t) => t.value === s.timezone);
  const d = edit?.draft;
  const SHEETS = {
    profile: { title: 'Personal information', save: 'Save' },
    password: { title: 'Password & security', save: 'Update password' },
    timezone: { title: 'Time zone', save: 'Save' },
    duration: { title: 'Default class duration', save: 'Save' },
    availability: { title: 'Availability', save: 'Save' },
    language: { title: 'Language', save: 'Save' },
    appearance: { title: 'Appearance', save: 'Save' },
    calendar: { title: 'Calendar integration', save: 'Save' },
    support: { title: 'Contact support', save: 'Send message' },
  };

  return (
    <div className="space-y-5">
      {/* Phones: the header has no room for the page title */}
      <p className="sm:hidden text-[17px] font-semibold text-[#0f172a]">Profile &amp; settings</p>

      <div className="bg-white rounded-xl border border-[#e8eef6] px-4 py-3.5 flex items-center gap-3">
        <img src={tutorAvatar} alt="" className="w-12 h-12 rounded-full object-cover bg-[#e8f1fd] shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-semibold text-[#0f172a] leading-tight truncate">{s.name}</p>
          <p className="text-[11px] font-medium text-[#0a66d8] truncate">{s.role}</p>
          <p className="text-[10.5px] text-[#64748b] truncate">{s.email}</p>
        </div>
        <SecondaryButton onClick={() => open('profile')} className="shrink-0">Edit profile</SecondaryButton>
      </div>

      <Section title="Account">
        <LinkRow label="Personal information" value="Name, photo and email" onClick={() => open('profile')} />
        <LinkRow
          label="Password & security"
          value={s.passwordChanged ? `Password changed ${s.passwordChanged.toLowerCase()}` : 'Password and sign-in settings'}
          onClick={() => open('password', { current: '', next: '', confirm: '' })}
        />
      </Section>

      <Section title="Teaching preferences">
        <LinkRow label="Time zone" value={tz?.label} onClick={() => open('timezone')} />
        <LinkRow label="Default class duration" value={s.duration} onClick={() => open('duration')} />
        <LinkRow label="Availability" value={`${daysLabel(s.days)} · ${time12(s.from)}–${time12(s.to)}`} onClick={() => open('availability')} />
        <ToggleRow label="Assignment reminders" value="Remind students before a deadline" checked={s.toggles.assignmentReminders} onChange={toggle('assignmentReminders')} />
      </Section>

      <Section title="Notifications">
        <ToggleRow label="Class reminders" value="10 minutes before class" checked={s.toggles.classReminders} onChange={toggle('classReminders')} />
        <ToggleRow label="Assignment submissions" value="Notify when students submit work" checked={s.toggles.submissions} onChange={toggle('submissions')} />
        <ToggleRow label="Weekly progress digest" value="Receive your batch summary" checked={s.toggles.digest} onChange={toggle('digest')} />
      </Section>

      <Section title="App configuration">
        <LinkRow label="Language" value={s.language} onClick={() => open('language')} />
        <LinkRow label="Appearance" value={s.appearance} onClick={() => open('appearance')} />
        <LinkRow label="Calendar integration" value={s.calendar ? `Connected · ${s.calendar}` : 'Connect your calendar'} onClick={() => open('calendar', { calendar: s.calendar || CALENDARS[0] })} />
      </Section>

      <Section title="Support & privacy">
        <LinkRow label="Help centre" value="Guides and frequently asked questions" onClick={() => notify('Opening the help centre (demo)')} />
        <LinkRow label="Contact support" value="Get help with your tutor account" onClick={() => open('support', { message: '' })} />
        <LinkRow label="Privacy & terms" value="Policies and account information" onClick={() => notify('Opening privacy & terms (demo)')} />
      </Section>

      <Modal
        open={!!edit}
        title={edit ? SHEETS[edit.key].title : ''}
        onClose={close}
        footer={
          <>
            {edit?.key === 'calendar' && s.calendar && (
              <SecondaryButton
                onClick={() => {
                  setS((x) => ({ ...x, calendar: null }));
                  close();
                  notify('Calendar disconnected');
                }}
                className="mr-auto"
              >
                Disconnect
              </SecondaryButton>
            )}
            <SecondaryButton onClick={close}>Cancel</SecondaryButton>
            <PrimaryButton onClick={save}>{edit ? (edit.key === 'calendar' && !s.calendar ? 'Connect' : SHEETS[edit.key].save) : ''}</PrimaryButton>
          </>
        }
      >
        {edit?.key === 'profile' && (
          <>
            <div className="flex items-center gap-3 mb-3">
              <img src={tutorAvatar} alt="" className="w-11 h-11 rounded-full object-cover bg-[#e8f1fd]" />
              <button type="button" onClick={() => notify('Photo upload is not available in this demo')} className="relative after:absolute after:-inset-x-1 after:-inset-y-2 text-[12px] font-medium text-[#0a66d8] hover:underline cursor-pointer">
                Change photo
              </button>
            </div>
            <Field label="Full name"><input className={inputClass} value={d.name} onChange={(e) => setDraft('name')(e.target.value)} /></Field>
            <Field label="Title"><input className={inputClass} value={d.role} onChange={(e) => setDraft('role')(e.target.value)} /></Field>
            <Field label="Email"><input type="email" className={inputClass} value={d.email} onChange={(e) => setDraft('email')(e.target.value)} /></Field>
            <Field label="Phone"><input type="tel" className={inputClass} value={d.phone} onChange={(e) => setDraft('phone')(e.target.value)} /></Field>
          </>
        )}
        {edit?.key === 'password' && (
          <>
            <Field label="Current password"><input type="password" autoComplete="current-password" className={inputClass} value={d.current} onChange={(e) => setDraft('current')(e.target.value)} /></Field>
            <Field label="New password"><input type="password" autoComplete="new-password" className={inputClass} value={d.next} onChange={(e) => setDraft('next')(e.target.value)} /></Field>
            <Field label="Confirm new password"><input type="password" autoComplete="new-password" className={inputClass} value={d.confirm} onChange={(e) => setDraft('confirm')(e.target.value)} /></Field>
            <p className="text-[11px] text-[#64748b]">At least 8 characters. You’ll stay signed in on this device.</p>
          </>
        )}
        {edit?.key === 'timezone' && (
          <Field label="Time zone"><Select value={d.timezone} onChange={setDraft('timezone')} options={TIME_ZONES} /></Field>
        )}
        {edit?.key === 'duration' && <ChoiceList name="Default class duration" value={d.duration} onChange={setDraft('duration')} options={DURATIONS} />}
        {edit?.key === 'availability' && (
          <>
            <p className="mb-1.5 text-[12px] font-medium text-[#334155]">Days</p>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {DAYS.map((day) => {
                const on = d.days.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setDraft('days')(on ? d.days.filter((x) => x !== day) : [...d.days, day])}
                    className={`h-8 px-3 rounded-full text-[12px] font-medium border cursor-pointer ${on ? 'bg-[#0a66d8] border-[#0a66d8] text-white' : 'bg-white border-[#dbe3ee] text-[#334155] hover:bg-[#f2f7fe]'}`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="From"><Select value={d.from} onChange={setDraft('from')} options={HOURS.map((h) => ({ value: h, label: time12(h) }))} /></Field>
              <Field label="To"><Select value={d.to} onChange={setDraft('to')} options={HOURS.map((h) => ({ value: h, label: time12(h) }))} /></Field>
            </div>
          </>
        )}
        {edit?.key === 'language' && <ChoiceList name="Language" value={d.language} onChange={setDraft('language')} options={LANGUAGES} />}
        {edit?.key === 'appearance' && <ChoiceList name="Appearance" value={d.appearance} onChange={setDraft('appearance')} options={APPEARANCES} />}
        {edit?.key === 'calendar' && (
          <>
            <p className="mb-2 text-[12px] text-[#475569]">Sync your class schedule to an external calendar.</p>
            <ChoiceList name="Calendar" value={d.calendar} onChange={setDraft('calendar')} options={CALENDARS} />
          </>
        )}
        {edit?.key === 'support' && (
          <Field label="How can we help?">
            <textarea rows={5} className={`${inputClass} h-auto! py-2 resize-y`} value={d.message} onChange={(e) => setDraft('message')(e.target.value)} placeholder="Describe the issue with your tutor account…" />
          </Field>
        )}
        {edit?.error && <p className="mt-1 text-[12px] text-[#dc2626]" role="alert">{edit.error}</p>}
      </Modal>
    </div>
  );
}
