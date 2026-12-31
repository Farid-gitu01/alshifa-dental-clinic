export default function StatCard({ label, value, helper, icon: Icon, tone = 'default' }) {
  const accentBg =
    tone === 'accent'
      ? 'bg-accent/20 text-primary'
      : tone === 'warning'
        ? 'bg-amber-100 text-amber-800'
        : tone === 'danger'
          ? 'bg-red-100 text-red-700'
          : 'bg-primary/10 text-primary';

  return (
    <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-primary/10 bg-white p-4 shadow-xs transition-shadow hover:shadow-md sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="min-w-0 text-xs font-semibold uppercase tracking-[0.06em] text-text/60">
          {label}
        </p>
        {Icon && (
          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${accentBg}`}>
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="mt-3">
        <p className="truncate font-display text-2xl font-semibold tracking-[-0.02em] text-primary sm:text-[1.75rem]">
          {value}
        </p>
        {helper && <p className="mt-1 text-xs text-text/60">{helper}</p>}
      </div>
    </div>
  );
}
