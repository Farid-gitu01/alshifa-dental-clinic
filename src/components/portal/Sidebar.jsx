import {
  BarChart3,
  CalendarClock,
  CalendarDays,
  Database,
  FileText,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  Package,
  Receipt,
  ShieldCheck,
  Stethoscope,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { ROLE_LABELS } from '../../data/permissions.js';
import { PORTAL_CLINIC } from '../../data/portalDemoData.js';

const ICON_MAP = {
  LayoutDashboard,
  Users,
  CalendarDays,
  MessageCircle,
  Stethoscope,
  FileText,
  Receipt,
  CalendarClock,
  BarChart3,
  UserCheck,
  Package,
  ShieldCheck,
  Database,
};

export default function Sidebar({
  role,
  modules,
  activeKey,
  onSelect,
  onLogout,
  open,
  onClose,
}) {
  const sidebarInner = (
    <div className="flex h-full flex-col bg-primary text-white">
      <div className="flex items-center justify-between gap-2 border-b border-white/12 px-5 py-4">
        <div className="min-w-0">
          <p className="truncate font-display text-base font-semibold tracking-[-0.02em] text-white">
            {PORTAL_CLINIC.name}
          </p>
          <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
            {ROLE_LABELS[role]} Portal • Demo
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sidebar"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 lg:hidden cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label={`${ROLE_LABELS[role]} navigation`}>
        {modules.map((mod) => {
          const Icon = ICON_MAP[mod.icon] || LayoutDashboard;
          const isActive = activeKey === mod.key;
          return (
            <button
              key={mod.key}
              type="button"
              onClick={() => {
                onSelect(mod.key);
                onClose();
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-accent text-text shadow-xs'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{mod.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="border-t border-white/12 p-3">
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block xl:w-72">{sidebarInner}</aside>

      {/* Mobile / Tablet drawer */}
      {open && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Dashboard navigation">
          <div className="fixed inset-0 bg-text/60 backdrop-blur-xs" onClick={onClose} />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] shadow-2xl">{sidebarInner}</aside>
        </div>
      )}
    </>
  );
}
