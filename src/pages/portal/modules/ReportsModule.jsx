import { CalendarDays, IndianRupee, Users, Wallet } from 'lucide-react';
import { BarChartCard, DonutChartCard } from '../../../components/portal/SimpleCharts.jsx';
import StatCard from '../../../components/portal/StatCard.jsx';
import { formatCurrency, getTodayISO } from '../../../utils/portalUtils.js';

export default function ReportsModule({ role, patients, appointments, bills }) {
  const today = getTodayISO();
  const monthPrefix = today.slice(0, 7);

  const dailyRevenue = bills
    .filter((b) => b.date === today)
    .reduce((sum, b) => sum + (Number(b.paidAmount) || 0), 0);
  const monthlyRevenue = bills
    .filter((b) => (b.date || '').startsWith(monthPrefix))
    .reduce((sum, b) => sum + (Number(b.paidAmount) || 0), 0);
  const pendingPayments = bills.reduce(
    (sum, b) => sum + Math.max(0, (Number(b.totalAmount) || 0) - (Number(b.paidAmount) || 0)),
    0
  );

  const statusSegments = [
    { label: 'Scheduled', value: appointments.filter((a) => a.status === 'Scheduled').length, color: '#0B5260' },
    { label: 'Checked-In', value: appointments.filter((a) => a.status === 'Checked-In').length, color: '#25B8A6' },
    { label: 'Completed', value: appointments.filter((a) => a.status === 'Completed').length, color: '#10b981' },
    { label: 'Cancelled', value: appointments.filter((a) => a.status === 'Cancelled').length, color: '#ef4444' },
  ];

  const treatmentCounts = {};
  appointments.forEach((a) => {
    treatmentCounts[a.treatment] = (treatmentCounts[a.treatment] || 0) + 1;
  });
  const treatmentBarData = Object.entries(treatmentCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6)
    .map(([label, value], idx) => ({
      label,
      value,
      color: idx % 2 === 0 ? '#0B5260' : '#25B8A6',
    }));

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-primary/10 bg-white px-5 py-3 text-xs text-text/65">
        {role === 'admin'
          ? 'Clinic-wide analytics computed from fictional demo records.'
          : 'Scoped analytics showing only your own patients, appointments, and billing (demo records).'}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Patients" value={patients.length} icon={Users} />
        <StatCard label="Total Appointments" value={appointments.length} icon={CalendarDays} tone="accent" />
        <StatCard
          label="Daily / Monthly Revenue"
          value={formatCurrency(monthlyRevenue)}
          helper={`Today: ${formatCurrency(dailyRevenue)}`}
          icon={IndianRupee}
        />
        <StatCard label="Pending Payments" value={formatCurrency(pendingPayments)} icon={Wallet} tone="warning" />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <DonutChartCard
          title="Appointment Status Breakdown"
          subtitle="Live summary from current schedule"
          segments={statusSegments}
        />
        <BarChartCard
          title="Top Treatments (Appointments)"
          subtitle="Count of demo appointments by treatment type"
          data={treatmentBarData.length ? treatmentBarData : [{ label: 'No data yet', value: 0 }]}
        />
      </div>
    </div>
  );
}
