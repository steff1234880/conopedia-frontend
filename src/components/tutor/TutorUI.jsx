import React, { useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

/* Shared presentational building blocks for the Tutor Board (UI only). */

const AVATAR_TONES = [
  'bg-[#fde2e1] text-[#c2410c]',
  'bg-[#dbeafe] text-[#1d4ed8]',
  'bg-[#fce7f3] text-[#be185d]',
  'bg-[#dcfce7] text-[#15803d]',
  'bg-[#ede9fe] text-[#6d28d9]',
  'bg-[#fef3c7] text-[#b45309]',
];

function initialsOf(name = '') {
  return name
    .replace(/,.*$/, '')
    .split(' ')
    .filter((p) => p && !p.endsWith('.'))
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();
}

export function InitialsAvatar({ name, size = 'w-10 h-10', text = 'text-[13px]', ring = false, index }) {
  const i = index ?? name.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  return (
    <span
      className={`${size} ${text} ${AVATAR_TONES[i % AVATAR_TONES.length]} ${
        ring ? 'ring-2 ring-white' : ''
      } shrink-0 rounded-full inline-flex items-center justify-center font-bold`}
      aria-hidden="true"
    >
      {initialsOf(name)}
    </span>
  );
}

export function AvatarStack({ names = [], extra }) {
  return (
    <div className="flex items-center">
      <div className="flex -space-x-2">
        {names.slice(0, 3).map((n, idx) => (
          <InitialsAvatar key={n} name={n} index={idx} size="w-7 h-7" text="text-[10px]" ring />
        ))}
      </div>
      {extra && <span className="ml-3 text-[13px] text-[#475569]">{extra}</span>}
    </div>
  );
}

export function Card({ className = '', children, ...rest }) {
  return (
    <div
      className={`bg-white rounded-2xl border border-[#e8eef6] shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export function SectionHeader({ title, subtitle, action, className = '' }) {
  return (
    <div className={`flex items-end justify-between gap-3 mb-3.5 ${className}`}>
      <div className="min-w-0">
        <h2 className="text-[19px] sm:text-[20px] font-semibold text-[#0f172a] tracking-[-0.01em]">{title}</h2>
        {subtitle && <p className="text-[12px] text-[#64748b] mt-1">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function LinkButton({ children, onClick, icon: Icon }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0a66d8] hover:text-[#084fa8] hover:underline underline-offset-4 cursor-pointer shrink-0"
    >
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </button>
  );
}

export function ProgressRing({ value, size = 48, stroke = 4 }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e6eef9" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#0a66d8"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - value / 100)}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[11px] font-semibold text-[#0f172a]">
        {value}%
      </span>
    </div>
  );
}

export function ProgressBar({ value, tone = 'bg-[#0a66d8]' }) {
  return (
    <div className="h-1.5 w-full rounded-full bg-[#e9eff7] overflow-hidden">
      <div className={`h-full rounded-full ${tone}`} style={{ width: `${Math.min(100, value)}%` }} />
    </div>
  );
}

const BADGE_TONES = {
  live: 'bg-[#fdecec] text-[#dc2626]',
  upcoming: 'bg-[#e8f1fd] text-[#0a66d8]',
  completed: 'bg-[#e9f7ef] text-[#15803d]',
  warning: 'bg-[#fff4e5] text-[#c2410c]',
  neutral: 'bg-[#f1f5f9] text-[#475569]',
  purple: 'bg-[#f1ecff] text-[#6d28d9]',
};

export function Badge({ tone = 'neutral', children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-semibold uppercase tracking-wide ${BADGE_TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function PageHeading({ eyebrow, title, description, actions }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
      <div>
        {eyebrow && <p className="text-[11px] font-medium uppercase tracking-wide text-[#64748b] mb-1.5">{eyebrow}</p>}
        <h1 className="text-[26px] sm:text-[30px] font-semibold text-[#0f172a] tracking-[-0.02em]">{title}</h1>
        {description && <p className="text-[14px] text-[#64748b] mt-1.5">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2.5">{actions}</div>}
    </div>
  );
}

export function PrimaryButton({ children, onClick, icon: Icon, className = '', type = 'button' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 h-11 px-4.5 rounded-xl bg-[#0a66d8] text-white text-[14px] font-medium shadow-[0_6px_16px_-6px_rgba(10,102,216,0.6)] hover:bg-[#0858bd] active:scale-[0.98] transition cursor-pointer ${className}`}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </button>
  );
}

export function SecondaryButton({ children, onClick, icon: Icon, className = '', type = 'button' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 h-11 px-4.5 rounded-xl bg-white border border-[#cfe0f6] text-[#0a66d8] text-[14px] font-medium hover:bg-[#f2f7fe] hover:border-[#9fc3ee] active:scale-[0.98] transition cursor-pointer ${className}`}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </button>
  );
}

export function FilterChips({ options, value, onChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 -mb-1 [scrollbar-width:none]">
      {options.map((opt) => {
        const active = opt === value;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`shrink-0 h-9 px-3.5 rounded-full text-[13px] font-medium border transition cursor-pointer ${
              active
                ? 'bg-[#0a66d8] border-[#0a66d8] text-white'
                : 'bg-white border-[#e2e8f0] text-[#475569] hover:border-[#9fc3ee] hover:text-[#0a66d8]'
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

export function Modal({ open, title, onClose, children, footer }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-[#0f172a]/40 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between px-5 sm:px-6 pt-5 pb-3">
          <h3 className="text-[18px] font-semibold text-[#0f172a]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-2 -mr-2 rounded-full text-[#64748b] hover:bg-[#f1f5f9] cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="px-5 sm:px-6 pb-5 overflow-y-auto">{children}</div>
        {footer && <div className="px-5 sm:px-6 py-4 border-t border-[#eef2f6] flex justify-end gap-2.5">{footer}</div>}
      </div>
    </div>
  );
}

export function Field({ label, children }) {
  return (
    <label className="block mb-4">
      <span className="block text-[13px] font-medium text-[#334155] mb-1.5">{label}</span>
      {children}
    </label>
  );
}

export const inputClass =
  'w-full h-11 px-3.5 rounded-xl border border-[#dbe3ee] bg-white text-[14px] text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#0a66d8] focus:ring-3 focus:ring-[#0a66d8]/15 transition';

export function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="fixed z-[80] bottom-5 left-1/2 -translate-x-1/2 px-4 w-full max-w-sm pointer-events-none">
      <div className="flex items-center gap-2.5 bg-[#0f172a] text-white text-[13.5px] rounded-xl px-4 py-3 shadow-xl">
        <CheckCircle2 className="w-4.5 h-4.5 text-[#4ade80] shrink-0" />
        <span>{message}</span>
      </div>
    </div>
  );
}

export function EmptyState({ title, body }) {
  return (
    <div className="text-center py-14 px-6">
      <p className="text-[15px] font-semibold text-[#0f172a]">{title}</p>
      <p className="text-[13px] text-[#64748b] mt-1">{body}</p>
    </div>
  );
}
