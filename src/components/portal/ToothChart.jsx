import { TOOTH_CONDITIONS } from '../../data/portalDemoData.js';

const UPPER_RIGHT = [18, 17, 16, 15, 14, 13, 12, 11];
const UPPER_LEFT = [21, 22, 23, 24, 25, 26, 27, 28];
const LOWER_RIGHT = [48, 47, 46, 45, 44, 43, 42, 41];
const LOWER_LEFT = [31, 32, 33, 34, 35, 36, 37, 38];

const CONDITION_MAP = Object.fromEntries(TOOTH_CONDITIONS.map((c) => [c.key, c]));

export default function ToothChart({ value = {}, onChange, readOnly = false }) {
  const handleToggle = (toothNumber) => {
    if (readOnly || !onChange) return;
    const order = TOOTH_CONDITIONS.map((c) => c.key);
    const current = value[toothNumber] || 'healthy';
    const next = order[(order.indexOf(current) + 1) % order.length];
    const updated = { ...value };
    if (next === 'healthy') delete updated[toothNumber];
    else updated[toothNumber] = next;
    onChange(updated);
  };

  const renderTooth = (num) => {
    const condKey = value[num] || 'healthy';
    const cond = CONDITION_MAP[condKey] || CONDITION_MAP.healthy;
    return (
      <button
        key={num}
        type="button"
        disabled={readOnly}
        onClick={() => handleToggle(num)}
        title={`Tooth ${num}: ${cond.label}${readOnly ? '' : ' (click to cycle)'}`}
        className={`flex h-9 w-8 shrink-0 flex-col items-center justify-center rounded-lg border text-[10px] font-semibold transition-transform sm:h-10 sm:w-9 ${cond.color} ${readOnly ? 'cursor-default' : 'cursor-pointer hover:scale-105'}`}
      >
        <span>{num}</span>
      </button>
    );
  };

  return (
    <div className="space-y-3 rounded-2xl border border-primary/10 bg-background/50 p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-primary">
          FDI Adult Tooth Chart {!readOnly && <span className="font-normal normal-case text-text/55">(click a tooth to update condition)</span>}
        </p>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="min-w-[540px] space-y-2.5">
          <div className="flex items-center justify-center gap-1">
            {UPPER_RIGHT.map(renderTooth)}
            <span className="mx-1.5 h-8 w-px bg-primary/20" aria-hidden="true" />
            {UPPER_LEFT.map(renderTooth)}
          </div>
          <div className="border-t border-dashed border-primary/20" />
          <div className="flex items-center justify-center gap-1">
            {LOWER_RIGHT.map(renderTooth)}
            <span className="mx-1.5 h-8 w-px bg-primary/20" aria-hidden="true" />
            {LOWER_LEFT.map(renderTooth)}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        {TOOTH_CONDITIONS.map((cond) => (
          <span
            key={cond.key}
            className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-medium ${cond.color}`}
          >
            {cond.label}
          </span>
        ))}
      </div>
    </div>
  );
}
