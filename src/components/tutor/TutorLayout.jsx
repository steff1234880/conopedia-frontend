import React, { useMemo, useState } from 'react';
import {
  House,
  LayoutGrid,
  Users,
  CalendarDays,
  ClipboardList,
  Settings,
  LogOut,
  Search,
  Bell,
  ChevronDown,
  Menu,
  X,
  UserRound,
} from 'lucide-react';
import canopediaWordmark from '../../assets/canopedia-wordmark.png';
import tutorAvatar from '../../assets/myspace-avatar.png';
import { tutorProfile, notifications, batches, students, assignments } from './tutorMockData';

const TUTOR_NAV = [
  { key: 'dashboard', label: 'Dashboard', icon: House },
  { key: 'batches', label: 'Batches', icon: LayoutGrid },
  { key: 'students', label: 'Students', icon: Users },
  { key: 'schedule', label: 'Schedule', icon: CalendarDays },
  { key: 'assignments', label: 'Assignments', icon: ClipboardList },
];

const PAGE_TITLES = {
  dashboard: 'Dashboard',
  batches: 'Batches',
  students: 'Students',
  schedule: 'Schedule',
  assignments: 'Assignments',
  settings: 'Settings',
};

function Brand() {
  return (
    <div>
      <img src={canopediaWordmark} alt="Canopedia" className="h-7 w-auto object-contain" />
      <p className="mt-1.5 text-[10.5px] font-semibold tracking-[0.04em] text-[#334155] uppercase">Tutor portal</p>
    </div>
  );
}

function NavItem({ item, active, onClick, compact = false }) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`group w-full flex items-center gap-3.5 rounded-xl text-left transition cursor-pointer ${
        compact ? 'px-3 py-2.5 text-[14px]' : 'px-4 h-12 text-[14.5px]'
      } ${
        active
          ? 'bg-[#e8f1fd] text-[#0a66d8] font-semibold'
          : 'text-[#1e293b] font-medium hover:bg-[#f3f7fc] hover:text-[#0a66d8]'
      }`}
    >
      <Icon
        className={`w-5 h-5 shrink-0 ${active ? 'text-[#0a66d8]' : 'text-[#475569] group-hover:text-[#0a66d8]'}`}
        strokeWidth={active ? 2.3 : 1.8}
        fill={active && item.key === 'dashboard' ? 'currentColor' : 'none'}
      />
      {item.label}
    </button>
  );
}

function SidebarContent({ page, onNavigate, onSignOut }) {
  return (
    <div className="flex flex-col h-full">
      <div className="px-6 pt-6 pb-8">
        <button type="button" onClick={() => onNavigate('dashboard')} className="cursor-pointer" aria-label="Go to dashboard">
          <Brand />
        </button>
      </div>

      <nav className="px-4 flex-1 overflow-y-auto" aria-label="Tutor navigation">
        <p className="px-2.5 mb-3 text-[11px] font-semibold tracking-[0.06em] text-[#475569] uppercase">Workspace</p>
        <div className="space-y-1.5">
          {TUTOR_NAV.map((item) => (
            <NavItem key={item.key} item={item} active={page === item.key} onClick={() => onNavigate(item.key)} />
          ))}
        </div>

        <div className="my-6 mx-1.5 border-t border-[#e8eef6]" />

        <p className="px-2.5 mb-2 text-[11px] font-semibold tracking-[0.06em] text-[#475569] uppercase">Quick access</p>
        <NavItem
          compact
          item={{ key: 'settings', label: 'Settings', icon: Settings }}
          active={page === 'settings'}
          onClick={() => onNavigate('settings')}
        />
      </nav>

      <div className="px-4 pb-4 pt-6">
        <button
          type="button"
          onClick={onSignOut}
          className="w-full flex items-center gap-3 h-11 px-4 rounded-xl border border-[#fbd5d5] bg-[#fff7f7] text-[#dc2626] text-[14px] font-medium hover:bg-[#feecec] transition cursor-pointer"
        >
          <LogOut className="w-4.5 h-4.5" />
          Sign out
        </button>
        <div className="mt-4 pt-4 border-t border-[#e8eef6] text-[11.5px] text-[#475569]">Canopedia · Version 1.0</div>
      </div>
    </div>
  );
}

function SearchBox({ onNavigate, className = '' }) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return [
      ...batches.filter((b) => `${b.name} ${b.program}`.toLowerCase().includes(q)).map((b) => ({ id: b.id, label: b.name, meta: b.program, page: 'batches', group: 'Batch' })),
      ...students.filter((s) => s.name.toLowerCase().includes(q)).map((s) => ({ id: s.id, label: s.name, meta: s.batch, page: 'students', group: 'Student' })),
      ...assignments.filter((a) => a.title.toLowerCase().includes(q)).map((a) => ({ id: a.id, label: a.title, meta: a.batch, page: 'assignments', group: 'Assignment' })),
    ].slice(0, 6);
  }, [query]);

  return (
    <div className={`relative ${className}`}>
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b] pointer-events-none" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setTimeout(() => setFocused(false), 150)}
        placeholder="Search batches, students, assignments..."
        aria-label="Search"
        className="w-full h-12 pl-11 pr-4 rounded-2xl bg-[#f6f9fc] border border-[#e3eaf3] text-[13.5px] text-[#0f172a] placeholder:text-[#64748b] focus:outline-none focus:bg-white focus:border-[#0a66d8] focus:ring-3 focus:ring-[#0a66d8]/12 transition"
      />
      {focused && query.trim() && (
        <div className="absolute left-0 right-0 mt-2 z-50 bg-white rounded-2xl border border-[#e2e8f0] shadow-xl p-1.5">
          {results.length === 0 ? (
            <p className="px-3 py-3 text-[13px] text-[#64748b]">No matches for “{query}”</p>
          ) : (
            results.map((r) => (
              <button
                key={`${r.group}-${r.id}`}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  setQuery('');
                  setFocused(false);
                  onNavigate(r.page);
                }}
                className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-[#f3f7fc] text-left cursor-pointer"
              >
                <span className="min-w-0">
                  <span className="block text-[13.5px] font-medium text-[#0f172a] truncate">{r.label}</span>
                  <span className="block text-[11.5px] text-[#64748b]">{r.meta}</span>
                </span>
                <span className="text-[10.5px] font-semibold uppercase tracking-wide text-[#0a66d8] bg-[#e8f1fd] rounded-md px-2 py-0.5 shrink-0">
                  {r.group}
                </span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

function NotificationsButton() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(notifications);
  const unread = items.filter((n) => n.unread).length;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#f6f9fc] border border-[#e3eaf3] flex items-center justify-center text-[#1e293b] hover:bg-[#eef4fb] transition cursor-pointer"
        aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}
        aria-expanded={open}
      >
        <Bell className="w-5 h-5" />
        {unread > 0 && <span className="absolute top-2.5 right-3 w-2 h-2 rounded-full bg-[#ef4444] ring-2 ring-white" />}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 z-50 w-[min(20rem,calc(100vw-2rem))] bg-white rounded-2xl border border-[#e2e8f0] shadow-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[14px] font-semibold text-[#0f172a]">Notifications</p>
              {unread > 0 && (
                <button
                  type="button"
                  onClick={() => setItems((list) => list.map((n) => ({ ...n, unread: false })))}
                  className="text-[12px] font-medium text-[#0a66d8] hover:underline cursor-pointer"
                >
                  Mark all read
                </button>
              )}
            </div>
            <ul className="divide-y divide-[#f1f5f9]">
              {items.map((n) => (
                <li key={n.id} className="py-2.5 flex gap-2.5">
                  <span className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${n.unread ? 'bg-[#0a66d8]' : 'bg-[#e2e8f0]'}`} />
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium text-[#0f172a]">{n.title}</p>
                    <p className="text-[12px] text-[#64748b] mt-0.5">{n.body}</p>
                    <p className="text-[11px] text-[#94a3b8] mt-1">{n.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

function ProfileMenu({ onNavigate, onSignOut }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-full p-0.5 pr-1 hover:bg-[#f3f7fc] transition cursor-pointer"
        aria-label="Profile menu"
        aria-expanded={open}
      >
        <img src={tutorAvatar} alt="" className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover bg-[#e8f1fd]" />
        <ChevronDown className={`hidden sm:block w-4 h-4 text-[#475569] transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 z-50 w-60 bg-white rounded-2xl border border-[#e2e8f0] shadow-xl p-2">
            <div className="px-3 py-2.5 border-b border-[#f1f5f9] mb-1">
              <p className="text-[14px] font-semibold text-[#0f172a]">{tutorProfile.fullName}</p>
              <p className="text-[12px] text-[#64748b]">{tutorProfile.role}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onNavigate('settings');
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[13.5px] text-[#1e293b] hover:bg-[#f3f7fc] cursor-pointer"
            >
              <UserRound className="w-4 h-4 text-[#475569]" /> Profile & settings
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[13.5px] text-[#dc2626] hover:bg-[#fff5f5] cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Sign out
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default function TutorLayout({ page, onNavigate, onSignOut, children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const go = (key) => {
    setDrawerOpen(false);
    onNavigate(key);
  };

  return (
    <div className="min-h-screen w-full bg-[#f6f9fc] text-[#0f172a]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-[244px] bg-white border-r border-[#e8eef6] z-30">
        <SidebarContent page={page} onNavigate={go} onSignOut={onSignOut} />
      </aside>

      {/* Mobile / tablet drawer */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-[60]">
          <div className="absolute inset-0 bg-[#0f172a]/40" onClick={() => setDrawerOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-[272px] max-w-[85vw] bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="absolute top-5 right-4 p-2 rounded-full text-[#475569] hover:bg-[#f1f5f9] cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent page={page} onNavigate={go} onSignOut={onSignOut} />
          </aside>
        </div>
      )}

      <div className="lg:pl-[244px]">
        {/* Top header */}
        <header className="sticky top-0 z-40 bg-white border-b border-[#e8eef6]">
          <div className="h-[68px] sm:h-[81px] px-4 sm:px-6 lg:px-9 flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden -ml-1 p-2 rounded-xl text-[#1e293b] hover:bg-[#f1f5f9] cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="hidden sm:block text-[22px] lg:text-[24px] font-semibold tracking-[-0.01em] text-[#0f172a] shrink-0">
              {PAGE_TITLES[page]}
            </h1>
            <img src={canopediaWordmark} alt="Canopedia" className="sm:hidden h-6 w-auto object-contain" />

            <div className="flex-1" />
            <SearchBox onNavigate={go} className="hidden md:block w-full max-w-[400px]" />
            <NotificationsButton />
            <ProfileMenu onNavigate={go} onSignOut={onSignOut} />
          </div>
          <div className="md:hidden px-4 pb-3">
            <SearchBox onNavigate={go} />
          </div>
        </header>

        <main className="px-4 sm:px-6 lg:px-9 py-6 sm:py-8 max-w-[1280px]">{children}</main>
      </div>
    </div>
  );
}
