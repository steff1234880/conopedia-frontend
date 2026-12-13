import React, { useState } from 'react';
import { UserRound, BellRing, SlidersHorizontal } from 'lucide-react';
import tutorAvatar from '../../assets/myspace-avatar.png';
import { tutorProfile } from './tutorMockData';
import { Card, PageHeading, PrimaryButton, SecondaryButton, Field, inputClass } from './TutorUI';

function Toggle({ checked, onChange, label, description }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <div className="min-w-0">
        <p className="text-[12.5px] font-medium text-[#0f172a] leading-tight">{label}</p>
        <p className="text-[11px] text-[#64748b]">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative w-8 h-[18px] rounded-full shrink-0 transition cursor-pointer ${checked ? 'bg-[#0a66d8]' : 'bg-[#cbd5e1]'}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-3.5' : ''}`} />
      </button>
    </div>
  );
}

function SectionTitle({ icon: Icon, title, description }) {
  return (
    <div className="flex items-center gap-2.5 mb-3">
      <span className="w-7 h-7 rounded-lg bg-[#e8f1fd] flex items-center justify-center shrink-0">
        <Icon className="w-3.5 h-3.5 text-[#0a66d8]" />
      </span>
      <div>
        <h2 className="text-[14px] font-semibold text-[#0f172a] leading-tight">{title}</h2>
        <p className="text-[11px] text-[#64748b]">{description}</p>
      </div>
    </div>
  );
}

const DEFAULT_PREFS = { classReminders: true, submissions: true, weeklyReport: true, studentAlerts: false };

export default function TutorSettingsPage({ notify }) {
  const [profile, setProfile] = useState({ name: tutorProfile.fullName, email: tutorProfile.email, phone: tutorProfile.phone, role: tutorProfile.role });
  const [prefs, setPrefs] = useState(DEFAULT_PREFS);
  const [timezone, setTimezone] = useState(tutorProfile.timezone);
  const [duration, setDuration] = useState('60 minutes');

  const set = (key) => (e) => setProfile((p) => ({ ...p, [key]: e.target.value }));
  const toggle = (key) => (v) => setPrefs((p) => ({ ...p, [key]: v }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        notify('Settings saved (demo only — nothing was sent)');
      }}
    >
      <PageHeading
        eyebrow="Quick access"
        title="Settings"
        description="Manage your tutor profile and preferences"
        actions={
          <>
            <SecondaryButton
              onClick={() => {
                setProfile({ name: tutorProfile.fullName, email: tutorProfile.email, phone: tutorProfile.phone, role: tutorProfile.role });
                setPrefs(DEFAULT_PREFS);
                notify('Changes discarded');
              }}
            >
              Cancel
            </SecondaryButton>
            <PrimaryButton type="submit">Save changes</PrimaryButton>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 max-w-[1080px]">
        <Card className="p-4">
          <SectionTitle icon={UserRound} title="Profile" description="How you appear to students and batches" />
          <div className="flex items-center gap-3 mb-3.5">
            <img src={tutorAvatar} alt="" className="w-11 h-11 rounded-full object-cover bg-[#e8f1fd]" />
            <div className="min-w-0">
              <p className="text-[13.5px] font-semibold text-[#0f172a] leading-tight">{profile.name}</p>
              <p className="text-[11.5px] text-[#64748b]">{profile.role}</p>
              <button type="button" onClick={() => notify('Photo upload is not available in this demo')} className="text-[11.5px] font-medium text-[#0a66d8] hover:underline cursor-pointer">
                Change photo
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3">
            <Field label="Full name"><input className={inputClass} value={profile.name} onChange={set('name')} /></Field>
            <Field label="Title"><input className={inputClass} value={profile.role} onChange={set('role')} /></Field>
            <Field label="Email"><input type="email" className={inputClass} value={profile.email} onChange={set('email')} /></Field>
            <Field label="Phone"><input type="tel" className={inputClass} value={profile.phone} onChange={set('phone')} /></Field>
          </div>
        </Card>

        <Card className="p-4">
          <SectionTitle icon={BellRing} title="Notifications" description="Choose what you want to hear about" />
          <div className="divide-y divide-[#f1f5f9]">
            <Toggle label="Class reminders" description="15 minutes before each live class" checked={prefs.classReminders} onChange={toggle('classReminders')} />
            <Toggle label="New submissions" description="When students submit assignments" checked={prefs.submissions} onChange={toggle('submissions')} />
            <Toggle label="Weekly report" description="Attendance register every Friday" checked={prefs.weeklyReport} onChange={toggle('weeklyReport')} />
            <Toggle label="At-risk student alerts" description="When a student falls below 65%" checked={prefs.studentAlerts} onChange={toggle('studentAlerts')} />
          </div>
        </Card>

        <Card className="p-4 lg:col-span-2">
          <SectionTitle icon={SlidersHorizontal} title="Teaching preferences" description="Defaults for new sessions" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3">
            <Field label="Time zone">
              <select className={`${inputClass} cursor-pointer`} value={timezone} onChange={(e) => setTimezone(e.target.value)}>
                <option>India Standard Time (IST)</option>
                <option>Gulf Standard Time (GST)</option>
                <option>Greenwich Mean Time (GMT)</option>
                <option>Eastern Time (ET)</option>
              </select>
            </Field>
            <Field label="Default class duration">
              <select className={`${inputClass} cursor-pointer`} value={duration} onChange={(e) => setDuration(e.target.value)}>
                <option>45 minutes</option>
                <option>60 minutes</option>
                <option>90 minutes</option>
              </select>
            </Field>
          </div>
        </Card>
      </div>
    </form>
  );
}
