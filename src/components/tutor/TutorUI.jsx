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

export function InitialsAvatar({ name, size = 'w-8 h-8', text = 'text-[11px]', ring = false, index }) {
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
    <div className="flex items-center min-w-0">
      <div className="flex -space-x-1.5">
        {names.slice(0, 3).map((n, idx) => (
          <InitialsAvatar key={n} name={n} index={idx} size="w-6 h-6" text="text-[10px]" ring />
        ))}
      </div>
      {extra && <span className="ml-2 text-[12px] text-[#475569] truncate">{extra}</span>}
    </div>
  );
}

export function Card({ className = '', children, ...rest }) {
  return (
    <div
      className={`bg-white rounded-xl border border-[#e8eef6] shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export function SectionHeader({ title, subtitle, action, className = '' }) {
  return (
    <div className={`flex items-end justify-between gap-3 mb-2.5 ${className}`}>
      <div className="min-w-0">
        <h2 className="text-[15px] sm:text-[16px] font-semibold text-[#0f172a] tracking-[-0.01em]">{title}</h2>
        {subtitle && <p className="text-[11px] text-[#64748b] mt-0.5">{subtitle}</p>}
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
      className="relative after:absolute after:-inset-x-1 after:-inset-y-2 inline-flex items-center gap-1 text-[12px] font-medium text-[#0a66d8] hover:text-[#084fa8] hover:underline underline-offset-4 cursor-pointer shrink-0"
    >
      {Icon && <Icon className="w-3.5 h-3.5" />}
      {children}
    </button>
  );
}

export function ProgressRing({ value, size = 38, stroke = 3.5 }) {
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
      <span className="absolute inset-0 flex items-center justify-center text-[10.5px] font-semibold text-[#0f172a]">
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
      className={`inline-flex items-center gap-1 px-1.5 py-[1px] rounded text-[10.5px] font-semibold uppercase tracking-wide whitespace-nowrap ${BADGE_TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function PageHeading({ eyebrow, title, description, actions }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-4">
      <div className="min-w-0">
        {eyebrow && <p className="text-[10px] font-medium uppercase tracking-wide text-[#64748b] mb-0.5">{eyebrow}</p>}
        <h1 className="text-[20px] sm:text-[22px] font-semibold leading-tight text-[#0f172a] tracking-[-0.02em]">{title}</h1>
        {description && <p className="text-[12.5px] text-[#64748b] mt-0.5">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2 shrink-0">{actions}</div>}
    </div>
  );
}

export function PrimaryButton({ children, onClick, icon: Icon, className = '', type = 'button' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-lg bg-[#0a66d8] text-white text-[13px] font-medium shadow-[0_4px_12px_-6px_rgba(10,102,216,0.6)] hover:bg-[#0858bd] active:scale-[0.98] transition cursor-pointer ${className}`}
    >
      {Icon && <Icon className="w-3.5 h-3.5" />}
      {children}
    </button>
  );
}

export function SecondaryButton({ children, onClick, icon: Icon, className = '', type = 'button' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-lg bg-white border border-[#cfe0f6] text-[#0a66d8] text-[13px] font-medium hover:bg-[#f2f7fe] hover:border-[#9fc3ee] active:scale-[0.98] transition cursor-pointer ${className}`}
    >
      {Icon && <Icon className="w-3.5 h-3.5" />}
      {children}
    </button>
  );
}

export function FilterChips({ options, value, onChange }) {
  return (
    <div className="flex gap-1.5 relative overflow-x-auto pb-1 -mb-1 [scrollbar-width:none]">
      {options.map((opt) => {
        const active = opt === value;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`shrink-0 h-8 px-3 rounded-full text-[12px] font-medium border transition cursor-pointer ${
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

/** Compact stat tile used on the Schedule and Assignments pages. */
export function StatCard({ icon: Icon, iconClass, value, label }) {
  return (
    <Card className="px-3 py-2.5 flex items-center gap-2.5">
      <span className="w-8 h-8 rounded-lg bg-[#f4f7fb] flex items-center justify-center shrink-0">
        <Icon className={`w-4 h-4 ${iconClass}`} />
      </span>
      <div className="min-w-0">
        <p className="text-[17px] font-semibold text-[#0f172a] leading-none">{value}</p>
        <p className="mt-1 text-[11px] text-[#475569] leading-tight truncate">{label}</p>
      </div>
    </Card>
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
      <div className="relative w-full sm:max-w-md bg-white rounded-t-2xl sm:rounded-xl shadow-2xl max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between px-4 sm:px-5 pt-4 pb-2">
          <h3 className="text-[16px] font-semibold text-[#0f172a]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 -mr-1.5 rounded-full text-[#64748b] hover:bg-[#f1f5f9] cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>
        <div className="px-4 sm:px-5 pb-3 overflow-y-auto">{children}</div>
        {footer && <div className="px-4 sm:px-5 py-3 border-t border-[#eef2f6] flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}

export function Field({ label, children }) {
  return (
    <label className="block mb-3">
      <span className="block text-[12px] font-medium text-[#334155] mb-1">{label}</span>
      {children}
    </label>
  );
}

export const inputClass =
  'w-full h-9 px-3 rounded-lg border border-[#dbe3ee] bg-white text-[13px] text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#0a66d8] focus:ring-3 focus:ring-[#0a66d8]/15 transition';

export function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="fixed z-[80] bottom-4 left-1/2 -translate-x-1/2 px-4 w-full max-w-sm pointer-events-none">
      <div className="flex items-center gap-2 bg-[#0f172a] text-white text-[12.5px] rounded-lg px-3.5 py-2.5 shadow-xl">
        <CheckCircle2 className="w-4 h-4 text-[#4ade80] shrink-0" />
        <span>{message}</span>
      </div>
    </div>
  );
}

export function EmptyState({ title, body }) {
  return (
    <div className="text-center py-10 px-6">
      <p className="text-[14px] font-semibold text-[#0f172a]">{title}</p>
      <p className="text-[12px] text-[#64748b] mt-1">{body}</p>
    </div>
  );
}
