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
  settings: 'Profile & settings',
};

function Brand() {
  return (
    <div>
      <img src={canopediaWordmark} alt="Canopedia" className="h-5.5 w-auto object-contain" />
      <p className="mt-1 text-[10.5px] font-semibold tracking-[0.05em] text-[#334155] uppercase">Tutor portal</p>
    </div>
  );
}

function NavItem({ item, active, onClick }) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`group w-full flex items-center gap-2.5 h-9 px-3 rounded-lg text-left text-[13px] transition cursor-pointer ${
        active
          ? 'bg-[#e8f1fd] text-[#0a66d8] font-semibold'
          : 'text-[#1e293b] font-medium hover:bg-[#f3f7fc] hover:text-[#0a66d8]'
      }`}
    >
      <Icon
        className={`w-4 h-4 shrink-0 ${active ? 'text-[#0a66d8]' : 'text-[#475569] group-hover:text-[#0a66d8]'}`}
        strokeWidth={active ? 2.3 : 1.9}
        fill={active && item.key === 'dashboard' ? 'currentColor' : 'none'}
      />
      {item.label}
    </button>
  );
}

function SidebarContent({ page, onNavigate, onSignOut }) {
  return (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-4 pb-5">
        <button type="button" onClick={() => onNavigate('dashboard')} className="cursor-pointer" aria-label="Go to dashboard">
          <Brand />
        </button>
      </div>

      <nav className="px-3 flex-1 overflow-y-auto" aria-label="Tutor navigation">
        <p className="px-3 mb-1.5 text-[10px] font-semibold tracking-[0.06em] text-[#64748b] uppercase">Workspace</p>
        <div className="space-y-0.5">
          {TUTOR_NAV.map((item) => (
            <NavItem key={item.key} item={item} active={page === item.key} onClick={() => onNavigate(item.key)} />
          ))}
        </div>

        <div className="my-3.5 mx-2 border-t border-[#e8eef6]" />

        <p className="px-3 mb-1.5 text-[10px] font-semibold tracking-[0.06em] text-[#64748b] uppercase">Quick access</p>
        <NavItem
          item={{ key: 'settings', label: 'Settings', icon: Settings }}
          active={page === 'settings'}
          onClick={() => onNavigate('settings')}
        />
      </nav>

      <div className="px-3 pb-3 pt-4">
        <button
          type="button"
          onClick={onSignOut}
          className="w-full flex items-center gap-2.5 h-9 px-3 rounded-lg border border-[#fbd5d5] bg-[#fff7f7] text-[#dc2626] text-[13px] font-medium hover:bg-[#feecec] transition cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
        <div className="mt-3 pt-3 px-1 border-t border-[#e8eef6] text-[10.5px] text-[#64748b]">Canopedia · Version 1.0</div>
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
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#64748b] pointer-events-none" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setTimeout(() => setFocused(false), 150)}
        placeholder="Search batches, students, assignments..."
        aria-label="Search"
        className="w-full h-9 pl-8.5 pr-3 rounded-lg bg-[#f6f9fc] border border-[#e3eaf3] text-[12.5px] text-[#0f172a] placeholder:text-[#64748b] focus:outline-none focus:bg-white focus:border-[#0a66d8] focus:ring-3 focus:ring-[#0a66d8]/12 transition"
      />
      {focused && query.trim() && (
        <div className="absolute left-0 right-0 mt-1.5 z-50 bg-white rounded-xl border border-[#e2e8f0] shadow-xl p-1">
          {results.length === 0 ? (
            <p className="px-3 py-2.5 text-[12.5px] text-[#64748b]">No matches for “{query}”</p>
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
                className="w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg hover:bg-[#f3f7fc] text-left cursor-pointer"
              >
                <span className="min-w-0">
                  <span className="block text-[12.5px] font-medium text-[#0f172a] truncate">{r.label}</span>
                  <span className="block text-[11px] text-[#64748b]">{r.meta}</span>
                </span>
                <span className="text-[10.5px] font-semibold uppercase tracking-wide text-[#0a66d8] bg-[#e8f1fd] rounded px-1.5 py-0.5 shrink-0">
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
        className="relative w-9 h-9 rounded-full bg-[#f6f9fc] border border-[#e3eaf3] flex items-center justify-center text-[#1e293b] hover:bg-[#eef4fb] transition cursor-pointer"
        aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}
        aria-expanded={open}
      >
        <Bell className="w-4 h-4" />
        {unread > 0 && <span className="absolute top-2 right-2.5 w-1.5 h-1.5 rounded-full bg-[#ef4444] ring-2 ring-white" />}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 z-50 w-[min(18rem,calc(100vw-2rem))] bg-white rounded-xl border border-[#e2e8f0] shadow-xl p-3">
            <div className="flex items-center justify-between mb-1">
              <p className="text-[13px] font-semibold text-[#0f172a]">Notifications</p>
              {unread > 0 && (
                <button
                  type="button"
                  onClick={() => setItems((list) => list.map((n) => ({ ...n, unread: false })))}
                  className="relative after:absolute after:-inset-x-1 after:-inset-y-2 text-[11.5px] font-medium text-[#0a66d8] hover:underline cursor-pointer"
                >
                  Mark all read
                </button>
              )}
            </div>
            <ul className="divide-y divide-[#f1f5f9]">
              {items.map((n) => (
                <li key={n.id} className="py-2 flex gap-2">
                  <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${n.unread ? 'bg-[#0a66d8]' : 'bg-[#e2e8f0]'}`} />
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-medium text-[#0f172a]">{n.title}</p>
                    <p className="text-[11.5px] text-[#64748b] mt-0.5">{n.body}</p>
                    <p className="text-[10.5px] text-[#94a3b8] mt-0.5">{n.time}</p>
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
        className="flex items-center gap-1 rounded-full p-0.5 pr-1 hover:bg-[#f3f7fc] transition cursor-pointer"
        aria-label="Profile menu"
        aria-expanded={open}
      >
        <img src={tutorAvatar} alt="" className="w-8 h-8 rounded-full object-cover bg-[#e8f1fd]" />
        <ChevronDown className={`hidden sm:block w-3.5 h-3.5 text-[#475569] transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 z-50 w-56 bg-white rounded-xl border border-[#e2e8f0] shadow-xl p-1.5">
            <div className="px-2.5 py-2 border-b border-[#f1f5f9] mb-1">
              <p className="text-[13px] font-semibold text-[#0f172a]">{tutorProfile.fullName}</p>
              <p className="text-[11.5px] text-[#64748b]">{tutorProfile.role}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onNavigate('settings');
              }}
              className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-[12.5px] text-[#1e293b] hover:bg-[#f3f7fc] cursor-pointer"
            >
              <UserRound className="w-3.5 h-3.5 text-[#475569]" /> Profile & settings
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-[12.5px] text-[#dc2626] hover:bg-[#fff5f5] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign out
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default function TutorLayout({ page, title, onNavigate, onSignOut, headerContent = null, children }) {
  // Optional page-specific header (desktop only); replaces the title and search at lg+.
  const lgHide = headerContent ? 'lg:hidden' : '';
  // Profile & settings has no search bar (per design).
  const showSearch = page !== 'settings';
  const [drawerOpen, setDrawerOpen] = useState(false);

  const go = (key) => {
    setDrawerOpen(false);
    onNavigate(key);
  };

  return (
    <div className="min-h-screen w-full bg-[#f6f9fc] text-[#0f172a]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-[208px] bg-white border-r border-[#e8eef6] z-30">
        <SidebarContent page={page} onNavigate={go} onSignOut={onSignOut} />
      </aside>

      {/* Mobile / tablet drawer */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-[60]">
          <div className="absolute inset-0 bg-[#0f172a]/40" onClick={() => setDrawerOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-[232px] max-w-[82vw] bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="absolute top-3.5 right-3 p-1.5 rounded-full text-[#475569] hover:bg-[#f1f5f9] cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-4.5 h-4.5" />
            </button>
            <SidebarContent page={page} onNavigate={go} onSignOut={onSignOut} />
          </aside>
        </div>
      )}

      <div className="lg:pl-[208px]">
        {/* Top header */}
        <header className="sticky top-0 z-40 bg-white border-b border-[#e8eef6]">
          <div className="h-14 px-4 sm:px-5 lg:px-6 max-w-[1360px] mx-auto flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden -ml-1.5 p-1.5 rounded-lg text-[#1e293b] hover:bg-[#f1f5f9] cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            {headerContent && <div className="hidden lg:flex items-center flex-1 min-w-0">{headerContent}</div>}
            <h1 className={`hidden sm:block text-[17px] font-semibold tracking-[-0.01em] text-[#0f172a] truncate min-w-0 ${lgHide}`}>
              {title || PAGE_TITLES[page]}
            </h1>
            <img src={canopediaWordmark} alt="Canopedia" className="sm:hidden h-5 w-auto object-contain" />

            <div className={`flex-1 ${lgHide}`} />
            {showSearch && <SearchBox onNavigate={go} className={`hidden md:block w-full max-w-[320px] ${lgHide}`} />}
            <NotificationsButton />
            <ProfileMenu onNavigate={go} onSignOut={onSignOut} />
          </div>
          <div className={`md:hidden px-4 pb-2.5 ${showSearch ? '' : 'hidden'}`}>
            <SearchBox onNavigate={go} />
          </div>
        </header>

        <main className="px-4 sm:px-5 lg:px-6 py-4 sm:py-5 max-w-[1360px] mx-auto">{children}</main>
      </div>
    </div>
  );
}
