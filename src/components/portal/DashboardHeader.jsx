import { useState } from 'react';
import { Bell, LogOut, Menu } from 'lucide-react';
import StatusBadge from './StatusBadge.jsx';

export default function DashboardHeader({
  title,
  user,
  notifications = [],
  onOpenSidebar,
  onLogout,
}) {
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-primary/10 bg-white/95 px-4 backdrop-blur-md sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Open sidebar"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-background text-primary hover:bg-primary/5 lg:hidden cursor-pointer"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate font-display text-base font-semibold text-primary sm:text-lg">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <div className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label="Notifications"
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-primary/15 bg-background text-primary hover:bg-primary/5 cursor-pointer"
          >
            <Bell className="h-4 w-4" aria-hidden="true" />
            {notifications.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-text">
                {notifications.length}
              </span>
            )}
          </button>

          {notifOpen && (
            <>
              <div className="fixed inset-0 z-20" onClick={() => setNotifOpen(false)} />
              <div className="absolute right-0 z-30 mt-2 w-72 max-w-[85vw] rounded-2xl border border-primary/10 bg-white p-3 shadow-xl">
                <p className="border-b border-primary/10 pb-2 text-xs font-semibold uppercase tracking-[0.06em] text-primary">
                  Alerts ({notifications.length})
                </p>
                {notifications.length === 0 ? (
                  <p className="py-4 text-center text-xs text-text/55">No active alerts.</p>
                ) : (
                  <ul className="mt-2 max-h-60 space-y-2 overflow-y-auto">
                    {notifications.map((note, idx) => (
                      <li key={idx} className="rounded-xl bg-background p-2.5 text-xs text-text/80">
                        {note}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </>
          )}
        </div>

        <div className="hidden items-center gap-2 rounded-xl border border-primary/10 bg-background/70 px-3 py-1.5 sm:flex">
          <div className="min-w-0 text-right leading-tight">
            <p className="max-w-[160px] truncate text-xs font-semibold text-primary">{user?.name}</p>
            <p className="text-[10px] text-text/55">{user?.email}</p>
          </div>
          <StatusBadge value={user?.role} />
        </div>

        <button
          type="button"
          onClick={onLogout}
          aria-label="Sign out"
          title="Sign out"
          className="flex h-9 items-center gap-1.5 rounded-xl border border-primary/15 bg-white px-2.5 text-xs font-medium text-primary hover:bg-background sm:px-3 cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}
