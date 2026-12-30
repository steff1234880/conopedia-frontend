import React, { useEffect, useState } from 'react';
import {
  Settings,
  LogOut,
  Search,
  Bell,
  ChevronDown,
  Menu,
  X,
  CheckCircle2,
} from 'lucide-react';
import canopediaWordmark from '../assets/canopedia-wordmark.png';
import tutorAvatar from '../assets/mobile-header-avatar.png';
import { NOTIFICATIONS, TUTOR_PROFILE } from './tutorMockData';
import { TUTOR_NAV, PAGE_TITLES } from './tutorNav';


function SidebarContent({ activePage, onNavigate, onSignOut, onClose }) {
  const navButton = (item) => {
    const Icon = item.icon;
    const isActive = activePage === item.id;
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => {
          onNavigate(item.id);
          if (onClose) onClose();
        }}
        aria-current={isActive ? 'page' : undefined}
        className={`w-full flex items-center gap-3.5 h-12 px-4 rounded-xl text-[14.5px] transition cursor-pointer ${
          isActive
            ? 'bg-[#e8f1fd] text-[#0058b3] font-semibold'
            : 'text-[#1e293b] font-medium hover:bg-[#f4f7fb]'
        }`}
      >
        <Icon
          className={`w-[21px] h-[21px] shrink-0 ${isActive ? 'text-[#0066cc]' : 'text-[#475569]'}`}
          strokeWidth={isActive ? 2.2 : 1.8}
          fill={isActive && item.id === 'dashboard' ? 'currentColor' : 'none'}
        />
        <span>{item.label}</span>
      </button>
    );
  };

  return (
    <div className="h-full flex flex-col">
      <div className="px-6 pt-6 pb-2 flex items-start justify-between">
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="text-left cursor-pointer"
          aria-label="Canopedia Tutor Portal home"
        >
          <img src={canopediaWordmark} alt="Canopedia" className="w-[164px] h-auto" />
          <span className="block mt-1.5 text-[10.5px] font-semibold tracking-[0.04em] text-[#475569]">
            TUTOR PORTAL
          </span>
        </button>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="w-9 h-9 -mr-2 rounded-full flex items-center justify-center text-[#475569] hover:bg-[#f1f5f9] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav aria-label="Tutor workspace" className="px-4 mt-8 flex-1 overflow-y-auto">
        <p className="px-3 mb-3 text-[10.5px] font-semibold tracking-[0.06em] text-[#475569]">WORKSPACE</p>
        <div className="space-y-2.5">{TUTOR_NAV.map(navButton)}</div>

        <div className="my-7 mx-1 border-t border-[#e6ebf2]" />

        <p className="px-3 mb-3 text-[10.5px] font-semibold tracking-[0.06em] text-[#475569]">QUICK ACCESS</p>
        <button
          type="button"
          onClick={() => {
            onNavigate('settings');
            if (onClose) onClose();
          }}
          aria-current={activePage === 'settings' ? 'page' : undefined}
          className={`w-full flex items-center gap-2.5 h-10 px-3 rounded-xl text-[14px] transition cursor-pointer ${
            activePage === 'settings'
              ? 'bg-[#e8f1fd] text-[#0058b3] font-semibold'
              : 'text-[#475569] hover:bg-[#f4f7fb]'
          }`}
        >
          <Settings className="w-[18px] h-[18px]" strokeWidth={1.8} />
          <span>Settings</span>
        </button>
      </nav>

      <div className="px-4 pb-5 pt-4">
        <button
          type="button"
          onClick={onSignOut}
          className="w-full h-11 px-4 rounded-xl border border-[#fecaca] bg-[#fff7f7] text-[#dc2626] text-[13.5px] font-medium flex items-center gap-3 hover:bg-[#fff0f0] transition cursor-pointer"
        >
          <LogOut className="w-[17px] h-[17px]" strokeWidth={1.9} />
          <span>Sign out</span>
        </button>
        <div className="mt-5 pt-4 border-t border-[#e6ebf2] text-[11px] text-[#475569]">
          Canopedia · Version 1.0
        </div>
      </div>
    </div>
  );
}

export default function TutorLayout({
  activePage,
  onNavigate,
  onSignOut,
  headerSearch,
  onHeaderSearchChange,
  onHeaderSearchSubmit,
  toast,
  children,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const closeMenus = () => {
    setNotifOpen(false);
    setProfileOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#f7f9fc] text-[#0f172a]">
      {/* Desktop sidebar (lg and above) */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-[244px] bg-white border-r border-[#e6ebf2] z-30">
        <SidebarContent activePage={activePage} onNavigate={onNavigate} onSignOut={onSignOut} />
      </aside>

      {/* Mobile & tablet drawer */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-[70]">
          <div className="absolute inset-0 bg-[#0f172a]/35" onClick={() => setDrawerOpen(false)} />
          <aside
            aria-label="Tutor navigation"
            className="absolute inset-y-0 left-0 w-[272px] max-w-[85vw] bg-white shadow-[8px_0_30px_rgba(15,23,42,0.12)]"
          >
            <SidebarContent
              activePage={activePage}
              onNavigate={onNavigate}
              onSignOut={onSignOut}
              onClose={() => setDrawerOpen(false)}
            />
          </aside>
        </div>
      )}

      <div className="lg:pl-[244px] min-w-0">
        {/* Top header */}
        <header className="sticky top-0 z-40 bg-white border-b border-[#e6ebf2]">
          <div className="h-16 lg:h-[81px] px-4 sm:px-6 lg:px-9 flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-10 h-10 -ml-1 rounded-full flex items-center justify-center text-[#1e293b] hover:bg-[#f1f5f9] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <img src={canopediaWordmark} alt="Canopedia" className="lg:hidden h-6 w-auto object-contain" />

            <h1 className="hidden lg:block text-[24px] font-semibold tracking-[-0.01em] text-[#0f172a]">
              {PAGE_TITLES[activePage]}
            </h1>

            <form
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                onHeaderSearchSubmit();
              }}
              className="hidden md:flex ml-auto w-full max-w-[400px] relative items-center"
            >
              <Search className="absolute left-4 w-4 h-4 text-[#94a3b8] pointer-events-none" />
              <input
                type="search"
                value={headerSearch}
                onChange={(e) => onHeaderSearchChange(e.target.value)}
                placeholder="Search batches, students, assignments..."
                aria-label="Search batches, students, assignments"
                className="w-full h-[50px] rounded-full bg-white border border-[#dfe6ef] pl-11 pr-5 text-[13px] text-[#0f172a] placeholder:text-[#475569] outline-hidden focus:border-[#0066cc] focus:ring-2 focus:ring-[#0066cc]/15 transition"
              />
            </form>

            <div className="ml-auto md:ml-2 flex items-center gap-2 sm:gap-3">
              {/* Notifications */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen((v) => !v);
                    setProfileOpen(false);
                  }}
                  aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ''}`}
                  aria-expanded={notifOpen}
                  className="relative w-10 h-10 lg:w-[46px] lg:h-[46px] rounded-full bg-[#f3f6fa] hover:bg-[#e9eef5] flex items-center justify-center text-[#1e293b] transition cursor-pointer"
                >
                  <Bell className="w-[19px] h-[19px]" strokeWidth={1.8} />
                  {unreadCount > 0 && (
                    <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-[#ef4444] ring-2 ring-[#f3f6fa]" />
                  )}
                </button>
                {notifOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={closeMenus} />
                    <div className="absolute right-0 mt-2 w-[300px] max-w-[calc(100vw-2rem)] bg-white rounded-2xl border border-[#e6ebf2] shadow-[0_16px_40px_rgba(15,23,42,0.12)] z-50 overflow-hidden">
                      <div className="flex items-center justify-between px-4 py-3 border-b border-[#eef2f7]">
                        <span className="text-sm font-semibold">Notifications</span>
                        <button
                          type="button"
                          onClick={() => setNotifications((list) => list.map((n) => ({ ...n, unread: false })))}
                          className="text-xs font-semibold text-[#0066cc] hover:underline cursor-pointer"
                        >
                          Mark all read
                        </button>
                      </div>
                      <ul className="max-h-[320px] overflow-y-auto">
                        {notifications.map((n) => (
                          <li key={n.id} className="px-4 py-3 border-b last:border-b-0 border-[#f1f5f9] flex gap-3">
                            <span
                              className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                                n.unread ? 'bg-[#0066cc]' : 'bg-[#e2e8f0]'
                              }`}
                            />
                            <div className="min-w-0">
                              <p className="text-[13px] font-semibold text-[#0f172a]">{n.title}</p>
                              <p className="text-xs text-[#64748b] mt-0.5">{n.body}</p>
                              <p className="text-[11px] text-[#94a3b8] mt-1">{n.time}</p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}
              </div>

              {/* Profile */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen((v) => !v);
                    setNotifOpen(false);
                  }}
                  aria-label="Open profile menu"
                  aria-expanded={profileOpen}
                  className="flex items-center gap-2 sm:gap-3 rounded-full cursor-pointer"
                >
                  <img
                    src={tutorAvatar}
                    alt=""
                    className="w-10 h-10 lg:w-[46px] lg:h-[46px] rounded-full object-cover"
                  />
                  <ChevronDown className="hidden sm:block w-4 h-4 text-[#475569]" />
                </button>
                {profileOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={closeMenus} />
                    <div className="absolute right-0 mt-2 w-[240px] bg-white rounded-2xl border border-[#e6ebf2] shadow-[0_16px_40px_rgba(15,23,42,0.12)] z-50 overflow-hidden">
                      <div className="px-4 py-3.5 border-b border-[#eef2f7] flex items-center gap-3">
                        <img src={tutorAvatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold truncate">{TUTOR_PROFILE.fullName}</p>
                          <p className="text-xs text-[#64748b] truncate">{TUTOR_PROFILE.role}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          closeMenus();
                          onNavigate('settings');
                        }}
                        className="w-full px-4 py-2.5 text-left text-[13px] text-[#1e293b] hover:bg-[#f8fafc] flex items-center gap-2.5 cursor-pointer"
                      >
                        <Settings className="w-4 h-4 text-[#64748b]" />
                        Settings
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          closeMenus();
                          onSignOut();
                        }}
                        className="w-full px-4 py-2.5 text-left text-[13px] text-[#dc2626] hover:bg-[#fff7f7] flex items-center gap-2.5 cursor-pointer border-t border-[#f1f5f9]"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign out
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </header>

        <div className="px-4 sm:px-6 lg:px-9 pt-6 lg:pt-8 pb-12 max-w-[1440px]">
          <h1 className="lg:hidden text-[22px] font-semibold tracking-[-0.01em] text-[#0f172a] mb-4">
            {PAGE_TITLES[activePage]}
          </h1>
          {children}
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed z-[90] bottom-5 left-1/2 -translate-x-1/2 lg:left-[calc(50%+122px)] w-[calc(100%-2rem)] max-w-[420px] rounded-2xl bg-[#0f172a] text-white px-4 py-3 shadow-[0_12px_30px_rgba(15,23,42,0.25)] flex items-center gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-[#4ade80] shrink-0" />
          <span className="text-[13px]">{toast}</span>
        </div>
      )}
    </div>
  );
}
