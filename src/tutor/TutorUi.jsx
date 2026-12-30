import React, { useEffect } from 'react';
import { X } from 'lucide-react';

/**
 * Small shared building blocks for the Tutor Board (UI only).
 */

const AVATAR_TONES = [
  'bg-[#dbeafe] text-[#1d4ed8]',
  'bg-[#fce7f3] text-[#be185d]',
  'bg-[#dcfce7] text-[#15803d]',
  'bg-[#fef3c7] text-[#b45309]',
  'bg-[#ede9fe] text-[#6d28d9]',
  'bg-[#cffafe] text-[#0e7490]',
];

function toneFor(name = '') {
  let sum = 0;
  for (let i = 0; i < name.length; i += 1) sum += name.charCodeAt(i);
  return AVATAR_TONES[sum % AVATAR_TONES.length];
}

function initialsOf(name = '') {
  return name
    .replace(/,.*$/, '')
    .replace(/^(Dr|Prof|Mr|Mrs|Ms)\.?\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export function InitialsAvatar({ name, size = 'w-9 h-9', textSize = 'text-xs', ring = false }) {
  return (
    <span
      aria-hidden="true"
      className={`${size} ${textSize} ${toneFor(name)} ${
        ring ? 'ring-2 ring-white' : ''
      } rounded-full inline-flex items-center justify-center font-bold shrink-0 select-none`}
    >
      {initialsOf(name)}
    </span>
  );
}

export function AvatarStack({ names = [], max = 3 }) {
  return (
    <div className="flex -space-x-2" aria-hidden="true">
      {names.slice(0, max).map((n) => (
        <InitialsAvatar key={n} name={n} size="w-8 h-8" textSize="text-[10px]" ring />
      ))}
    </div>
  );
}

export function ProgressRing({ percent = 0, size = 48, stroke = 4, color = '#0066cc', label = true }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <span className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e6eef8" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (clamped / 100) * c}
        />
      </svg>
      {label && (
        <span className="absolute text-[11px] font-semibold text-[#0f172a]">{clamped}%</span>
      )}
    </span>
  );
}

const PILL_STYLES = {
  'In progress': 'bg-[#eaf3ff] text-[#0066cc]',
  Finished: 'bg-[#ecfdf5] text-[#047857]',
  Completed: 'bg-[#ecfdf5] text-[#047857]',
  'On track': 'bg-[#ecfdf5] text-[#047857]',
  'Needs attention': 'bg-[#fff1f2] text-[#e11d48]',
  Active: 'bg-[#eaf3ff] text-[#0066cc]',
  Overdue: 'bg-[#fff1f2] text-[#e11d48]',
  Draft: 'bg-[#f1f5f9] text-[#475569]',
};

export function StatusPill({ status }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap ${
        PILL_STYLES[status] || 'bg-[#f1f5f9] text-[#475569]'
      }`}
    >
      {status}
    </span>
  );
}

export function FilterTabs({ tabs, active, onChange, label }) {
  return (
    <div role="tablist" aria-label={label} className="flex gap-2 overflow-x-auto pb-1 -mb-1 [scrollbar-width:none]">
      {tabs.map((tab) => {
        const isActive = tab.id === active;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
              isActive
                ? 'bg-[#0066cc] text-white shadow-[0_2px_8px_rgba(0,102,204,0.25)]'
                : 'bg-white border border-[#e2e8f0] text-[#475569] hover:bg-[#f1f5f9]'
            }`}
          >
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span
                className={`px-1.5 rounded-full text-[10px] font-bold ${
                  isActive ? 'bg-white/20 text-white' : 'bg-[#eef2f7] text-[#475569]'
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function SearchField({ value, onChange, placeholder, icon: Icon, className = '' }) {
  return (
    <label className={`relative flex items-center ${className}`}>
      <span className="sr-only">{placeholder}</span>
      {Icon && <Icon className="absolute left-3.5 w-4 h-4 text-[#94a3b8] pointer-events-none" />}
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-10 rounded-full bg-white border border-[#e2e8f0] pl-10 pr-4 text-[13px] text-[#0f172a] placeholder:text-[#94a3b8] outline-hidden focus:border-[#0066cc] focus:ring-2 focus:ring-[#0066cc]/15 transition"
      />
    </label>
  );
}

export function Modal({ open, title, subtitle, onClose, children, footer, width = 'max-w-lg' }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-[#0f172a]/40 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className={`w-full ${width} bg-white rounded-t-3xl sm:rounded-3xl shadow-[0_24px_60px_rgba(15,23,42,0.18)] max-h-[92vh] flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 pt-5 pb-4 border-b border-[#eef2f7]">
          <div>
            <h3 className="text-[17px] font-bold text-[#0f172a]">{title}</h3>
            {subtitle && <p className="text-xs text-[#64748b] mt-1">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#64748b] hover:bg-[#f1f5f9] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="px-5 sm:px-6 py-5 overflow-y-auto">{children}</div>
        {footer && (
          <div className="px-5 sm:px-6 py-4 border-t border-[#eef2f7] flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export function FormField({ label, children, hint }) {
  return (
    <label className="block space-y-1.5">
      <span className="block text-[12px] font-semibold text-[#334155]">{label}</span>
      {children}
      {hint && <span className="block text-[11px] text-[#94a3b8]">{hint}</span>}
    </label>
  );
}

export function PrimaryButton({ children, className = '', ...props }) {
  return (
    <button
      type="button"
      {...props}
      className={`inline-flex items-center justify-center gap-2 h-10 px-5 rounded-xl bg-[#0066cc] hover:bg-[#0058b3] text-white text-[13px] font-semibold shadow-[0_4px_12px_rgba(0,102,204,0.22)] transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ children, className = '', ...props }) {
  return (
    <button
      type="button"
      {...props}
      className={`inline-flex items-center justify-center gap-2 h-10 px-5 rounded-xl bg-white border border-[#dbe4f0] hover:bg-[#f8fafc] text-[#0066cc] text-[13px] font-semibold transition cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}

export function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative w-10 h-6 rounded-full transition cursor-pointer shrink-0 ${
        checked ? 'bg-[#0066cc]' : 'bg-[#cbd5e1]'
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-4' : ''
        }`}
      />
    </button>
  );
}

export function EmptyState({ title, body }) {
  return (
    <div className="rounded-2xl border border-dashed border-[#dbe4f0] bg-white px-6 py-10 text-center">
      <p className="text-sm font-semibold text-[#0f172a]">{title}</p>
      {body && <p className="text-xs text-[#64748b] mt-1">{body}</p>}
    </div>
  );
}
