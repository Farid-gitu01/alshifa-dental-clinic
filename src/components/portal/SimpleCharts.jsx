export function BarChartCard({ title, subtitle, data, formatValue = (v) => v }) {
  const maxVal = Math.max(1, ...data.map((d) => d.value));

  return (
    <div className="min-w-0 rounded-2xl border border-primary/10 bg-white p-5 shadow-xs">
      <h3 className="font-display text-base font-semibold text-primary">{title}</h3>
      {subtitle && <p className="mt-0.5 text-xs text-text/60">{subtitle}</p>}

      <div className="mt-5 space-y-3">
        {data.map((item) => {
          const pct = Math.max(0, Math.min(100, (item.value / maxVal) * 100));
          return (
            <div key={item.label} className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="truncate font-medium text-text/80">{item.label}</span>
                <span className="shrink-0 font-semibold text-primary">{formatValue(item.value)}</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-background">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${pct}%`, backgroundColor: item.color || '#0B5260' }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function DonutChartCard({ title, subtitle, segments }) {
  const total = Math.max(1, segments.reduce((sum, s) => sum + s.value, 0));
  const rawTotal = segments.reduce((sum, s) => sum + s.value, 0);
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="min-w-0 rounded-2xl border border-primary/10 bg-white p-5 shadow-xs">
      <h3 className="font-display text-base font-semibold text-primary">{title}</h3>
      {subtitle && <p className="mt-0.5 text-xs text-text/60">{subtitle}</p>}

      <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row">
        <svg width="136" height="136" viewBox="0 0 136 136" className="shrink-0">
          <circle cx="68" cy="68" r={radius} fill="none" stroke="#F2FAFA" strokeWidth="18" />
          {segments.map((seg) => {
            const len = (seg.value / total) * circumference;
            const dashOffset = -offset;
            offset += len;
            return (
              <circle
                key={seg.label}
                cx="68"
                cy="68"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth="18"
                strokeDasharray={`${len} ${circumference}`}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 68 68)"
              />
            );
          })}
          <text x="68" y="65" textAnchor="middle" className="fill-primary font-display text-xl font-semibold">
            {rawTotal}
          </text>
          <text x="68" y="82" textAnchor="middle" className="fill-text/55 text-[10px] font-medium">
            Total
          </text>
        </svg>

        <ul className="w-full min-w-0 space-y-2 text-sm">
          {segments.map((seg) => (
            <li key={seg.label} className="flex items-center justify-between gap-3">
              <span className="flex min-w-0 items-center gap-2">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: seg.color }} />
                <span className="truncate text-text/80">{seg.label}</span>
              </span>
              <span className="shrink-0 font-semibold text-primary">{seg.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
