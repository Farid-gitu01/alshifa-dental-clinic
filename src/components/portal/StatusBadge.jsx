const STYLES = {
  scheduled: 'bg-sky-50 text-sky-800 border-sky-200',
  'checked-in': 'bg-accent/15 text-primary border-accent/40',
  completed: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  cancelled: 'bg-red-50 text-red-700 border-red-200',
  paid: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  partial: 'bg-amber-50 text-amber-800 border-amber-200',
  pending: 'bg-orange-50 text-orange-800 border-orange-200',
  upcoming: 'bg-sky-50 text-sky-800 border-sky-200',
  active: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  inactive: 'bg-slate-100 text-slate-600 border-slate-300',
  'low stock': 'bg-red-50 text-red-700 border-red-200',
  expiring: 'bg-amber-50 text-amber-800 border-amber-200',
  expired: 'bg-red-100 text-red-800 border-red-300',
  'in stock': 'bg-emerald-50 text-emerald-800 border-emerald-200',
  admin: 'bg-primary text-white border-primary',
  doctor: 'bg-accent/20 text-primary border-accent/40',
  receptionist: 'bg-sky-100 text-sky-900 border-sky-200',
  success: 'bg-emerald-50 text-emerald-800 border-emerald-200',
};

export default function StatusBadge({ value, className = '' }) {
  const key = String(value || '').toLowerCase();
  const matched =
    STYLES[key] ||
    (key.startsWith('failed') || key.startsWith('blocked')
      ? 'bg-red-50 text-red-700 border-red-200'
      : 'bg-slate-100 text-slate-700 border-slate-200');

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${matched} ${className}`}
    >
      {value}
    </span>
  );
}
