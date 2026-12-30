import React, { useState } from 'react';
import { UserRound, Bell, SlidersHorizontal, Lock } from 'lucide-react';
import tutorAvatar from '../../assets/mobile-header-avatar.png';
import { TUTOR_PROFILE } from '../tutorMockData';
import { FormField, PrimaryButton, SecondaryButton, Toggle } from '../TutorUi';
import { inputClass } from '../tutorNav';

const SECTIONS = [
  { id: 'profile', label: 'Profile', icon: UserRound },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'preferences', label: 'Preferences', icon: SlidersHorizontal },
  { id: 'security', label: 'Security', icon: Lock },
];

export default function TutorSettingsPage({ onToast }) {
  const [section, setSection] = useState('profile');
  const [profile, setProfile] = useState({
    fullName: TUTOR_PROFILE.fullName,
    email: TUTOR_PROFILE.email,
    phone: TUTOR_PROFILE.phone,
    specialty: TUTOR_PROFILE.specialty,
  });
  const [notify, setNotify] = useState({ submissions: true, classReminders: true, attendance: false, weekly: true });
  const [prefs, setPrefs] = useState({ timezone: TUTOR_PROFILE.timezone, language: 'English', compact: false });

  const save = () => onToast('Settings saved for this preview — nothing was sent anywhere.');

  return (
    <div className="space-y-6">
      <p className="text-[14px] text-[#475569] -mt-1">Manage your tutor profile and how the portal works for you.</p>

      <div className="grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)] gap-6">
        <nav aria-label="Settings sections" className="flex lg:flex-col gap-2 overflow-x-auto [scrollbar-width:none]">
          {SECTIONS.map((s) => {
            const Icon = s.icon;
            const active = s.id === section;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSection(s.id)}
                aria-current={active ? 'true' : undefined}
                className={`flex items-center gap-2.5 h-10 px-4 rounded-xl text-[13.5px] whitespace-nowrap transition cursor-pointer ${
                  active ? 'bg-[#e8f1fd] text-[#0058b3] font-semibold' : 'text-[#475569] hover:bg-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {s.label}
              </button>
            );
          })}
        </nav>

        <section className="rounded-2xl bg-white border border-[#eef2f7] shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-5 sm:p-6">
          {section === 'profile' && (
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <img src={tutorAvatar} alt="" className="w-16 h-16 rounded-full object-cover" />
                <div>
                  <p className="text-[16px] font-semibold">{profile.fullName}</p>
                  <p className="text-[12.5px] text-[#64748b]">{TUTOR_PROFILE.role}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  ['fullName', 'Full name'],
                  ['email', 'Email'],
                  ['phone', 'Phone'],
                  ['specialty', 'Teaching focus'],
                ].map(([key, label]) => (
                  <FormField key={key} label={label}>
                    <input
                      className={inputClass}
                      value={profile[key]}
                      onChange={(e) => setProfile((p) => ({ ...p, [key]: e.target.value }))}
                    />
                  </FormField>
                ))}
              </div>
            </div>
          )}

          {section === 'notifications' && (
            <ul className="divide-y divide-[#f1f5f9] -my-2">
              {[
                ['submissions', 'New submissions', 'When a student submits an assignment'],
                ['classReminders', 'Class reminders', '15 minutes before each live class'],
                ['attendance', 'Attendance alerts', 'When a batch drops below 75% attendance'],
                ['weekly', 'Weekly report', 'A summary every Monday morning'],
              ].map(([key, title, body]) => (
                <li key={key} className="flex items-center justify-between gap-4 py-4">
                  <div>
                    <p className="text-[14px] font-medium">{title}</p>
                    <p className="text-[12px] text-[#64748b] mt-0.5">{body}</p>
                  </div>
                  <Toggle
                    label={title}
                    checked={notify[key]}
                    onChange={(v) => setNotify((n) => ({ ...n, [key]: v }))}
                  />
                </li>
              ))}
            </ul>
          )}

          {section === 'preferences' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField label="Time zone">
                  <select
                    className={inputClass}
                    value={prefs.timezone}
                    onChange={(e) => setPrefs((p) => ({ ...p, timezone: e.target.value }))}
                  >
                    <option>Asia/Kolkata (IST)</option>
                    <option>Asia/Dubai (GST)</option>
                    <option>Europe/London (GMT)</option>
                    <option>America/New_York (ET)</option>
                  </select>
                </FormField>
                <FormField label="Language">
                  <select
                    className={inputClass}
                    value={prefs.language}
                    onChange={(e) => setPrefs((p) => ({ ...p, language: e.target.value }))}
                  >
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Malayalam</option>
                  </select>
                </FormField>
              </div>
              <div className="flex items-center justify-between gap-4 pt-2">
                <div>
                  <p className="text-[14px] font-medium">Compact tables</p>
                  <p className="text-[12px] text-[#64748b] mt-0.5">Show more rows on the Students page</p>
                </div>
                <Toggle
                  label="Compact tables"
                  checked={prefs.compact}
                  onChange={(v) => setPrefs((p) => ({ ...p, compact: v }))}
                />
              </div>
            </div>
          )}

          {section === 'security' && (
            <div className="space-y-4">
              <p className="text-[13px] text-[#475569]">
                Password and sign-in are managed by your Canopedia account. This preview doesn&apos;t change them.
              </p>
              <SecondaryButton onClick={() => onToast('Password change is not available in this UI preview.')}>
                <Lock className="w-4 h-4" />
                Change password
              </SecondaryButton>
            </div>
          )}

          {section !== 'security' && (
            <div className="mt-6 pt-5 border-t border-[#f1f5f9] flex justify-end">
              <PrimaryButton onClick={save}>Save changes</PrimaryButton>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
