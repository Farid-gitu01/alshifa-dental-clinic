import { useState } from 'react';
import { Download, RotateCcw, ShieldCheck } from 'lucide-react';
import DataTable from '../../../components/portal/DataTable.jsx';
import StatCard from '../../../components/portal/StatCard.jsx';
import StatusBadge from '../../../components/portal/StatusBadge.jsx';
import { downloadJsonFile, formatDateTime } from '../../../utils/portalUtils.js';

export default function BackupSecurityModule({ currentUser, state, onResetDemoData }) {
  const [notice, setNotice] = useState('');

  const handleExport = () => {
    downloadJsonFile('al-shifa-demo-backup.json', {
      exportedAt: new Date().toISOString(),
      disclaimer: 'Frontend demo backup snapshot — fictional sample records only.',
      data: state,
    });
    setNotice('Demo JSON backup file exported locally.');
  };

  const handleReset = () => {
    onResetDemoData(currentUser);
    setNotice('All demo records reset back to initial sample state.');
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
        <strong>Demo Interface Only:</strong> No live server backups or production security services are connected yet. This module demonstrates local JSON export, activity logs, and login history prior to backend integration.
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Active Accounts" value={state.staffUsers.filter((u) => u.status === 'active').length} icon={ShieldCheck} tone="accent" />
        <StatCard label="Activity Entries" value={state.activityLogs.length} />
        <StatCard label="Login Events" value={state.loginLogs.length} />
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-primary/10 bg-white p-5 shadow-xs">
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90 cursor-pointer"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Export Demo Data (JSON)
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-red-200 px-4 text-sm font-medium text-red-700 hover:bg-red-50 cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset Demo Data
        </button>
        {notice && <p className="text-xs font-medium text-accent">{notice}</p>}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="min-w-0 space-y-2.5">
          <h3 className="font-display text-base font-semibold text-primary">Login Activity</h3>
          <DataTable
            columns={[
              { key: 'email', label: 'Email' },
              { key: 'role', label: 'Role', render: (r) => <StatusBadge value={r.role} /> },
              { key: 'status', label: 'Status', render: (r) => <StatusBadge value={r.status} /> },
              { key: 'timestamp', label: 'Time', render: (r) => <span className="text-xs text-text/60">{formatDateTime(r.timestamp)}</span> },
            ]}
            rows={state.loginLogs.slice(0, 12)}
          />
        </div>

        <div className="min-w-0 space-y-2.5">
          <h3 className="font-display text-base font-semibold text-primary">Recent Activity Log</h3>
          <DataTable
            columns={[
              { key: 'actor', label: 'Actor', render: (r) => <span className="font-medium text-primary">{r.actor}</span> },
              { key: 'action', label: 'Action', render: (r) => <span className="text-xs">{r.action}</span> },
              { key: 'timestamp', label: 'Time', render: (r) => <span className="text-xs text-text/60">{formatDateTime(r.timestamp)}</span> },
            ]}
            rows={state.activityLogs.slice(0, 12)}
          />
        </div>
      </div>
    </div>
  );
}
