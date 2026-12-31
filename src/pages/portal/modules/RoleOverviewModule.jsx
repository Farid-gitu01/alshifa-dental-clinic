import { CalendarClock, CalendarDays, CheckCircle2, Clock, Users } from 'lucide-react';
import StatCard from '../../../components/portal/StatCard.jsx';
import StatusBadge from '../../../components/portal/StatusBadge.jsx';
import { formatDate, getTodayISO } from '../../../utils/portalUtils.js';

export default function RoleOverviewModule({
  role,
  currentUser,
  patients,
  appointments,
  followUps,
  activityLogs,
  onNavigate,
  onUpdateAppointment,
}) {
  const today = getTodayISO();
  const todaysApts = appointments.filter((a) => a.date === today);
  const upcomingApts = appointments.filter((a) => a.date > today && a.status !== 'Cancelled');
  const checkedInCount = todaysApts.filter((a) => a.status === 'Checked-In').length;
  const pendingFollowUps = followUps.filter((f) => f.status !== 'Completed');
  const patientMap = Object.fromEntries(patients.map((p) => [p.id, p]));

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-xs sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">
          {role === 'doctor' ? 'Doctor Daily Overview' : 'Front Desk Daily Overview'}
        </p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-primary">
          Welcome, {currentUser.name}
        </h2>
        <p className="mt-1 text-sm text-text/70">
          {role === 'doctor'
            ? 'Showing only your own patients, schedule, and follow-ups (demo data).'
            : 'Showing assigned doctor schedule, check-ins, and pending front-desk tasks (demo data).'}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Today's Appointments" value={todaysApts.length} helper={formatDate(today)} icon={CalendarDays} />
        <StatCard
          label={role === 'doctor' ? 'My Patients' : 'Patient Check-ins'}
          value={role === 'doctor' ? patients.length : checkedInCount}
          helper={role === 'doctor' ? 'Registered under your care' : 'Checked-in today'}
          icon={role === 'doctor' ? Users : CheckCircle2}
          tone="accent"
        />
        <StatCard
          label={role === 'doctor' ? 'Pending Follow-ups' : 'Upcoming Visits'}
          value={role === 'doctor' ? pendingFollowUps.length : upcomingApts.length}
          helper={role === 'doctor' ? 'Upcoming or pending' : 'Scheduled ahead'}
          icon={role === 'doctor' ? CalendarClock : Clock}
          tone="warning"
        />
        <StatCard
          label={role === 'doctor' ? 'Upcoming Visits' : 'Pending Tasks'}
          value={role === 'doctor' ? upcomingApts.length : pendingFollowUps.length}
          helper="Follow-ups requiring call"
          icon={CalendarClock}
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="min-w-0 rounded-2xl border border-primary/10 bg-white p-5 shadow-xs lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-primary/10 pb-3">
            <h3 className="font-display text-base font-semibold text-primary">Today’s Schedule</h3>
            <button
              type="button"
              onClick={() => onNavigate('appointments')}
              className="text-xs font-semibold text-accent hover:text-primary cursor-pointer"
            >
              View All →
            </button>
          </div>
          {todaysApts.length === 0 ? (
            <p className="py-8 text-center text-sm text-text/55">No appointments scheduled today.</p>
          ) : (
            <ul className="mt-3 divide-y divide-primary/8">
              {todaysApts.map((apt) => (
                <li key={apt.id} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-primary">
                      {patientMap[apt.patientId]?.name || 'Patient'}
                    </p>
                    <p className="text-xs text-text/65">
                      {apt.time} • {apt.treatment}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge value={apt.status} />
                    {apt.status === 'Scheduled' && (
                      <button
                        type="button"
                        onClick={() => onUpdateAppointment(apt.id, { status: 'Checked-In' }, currentUser)}
                        className="rounded-lg border border-accent/40 bg-accent/15 px-2.5 py-1 text-xs font-medium text-primary hover:bg-accent/25 cursor-pointer"
                      >
                        Check In
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="min-w-0 rounded-2xl border border-primary/10 bg-white p-5 shadow-xs lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-primary/10 pb-3">
            <h3 className="font-display text-base font-semibold text-primary">
              {role === 'doctor' ? 'Recent Activity' : 'Pending Follow-ups'}
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('followups')}
              className="text-xs font-semibold text-accent hover:text-primary cursor-pointer"
            >
              Open →
            </button>
          </div>
          {role === 'doctor' ? (
            <ul className="mt-3 space-y-2.5">
              {activityLogs.slice(0, 5).map((log) => (
                <li key={log.id} className="rounded-xl bg-background/70 p-3 text-xs">
                  <p className="font-medium text-primary">{log.action}</p>
                  <p className="mt-0.5 text-text/55">{log.actor}</p>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="mt-3 space-y-2.5">
              {pendingFollowUps.slice(0, 5).map((fu) => (
                <li key={fu.id} className="flex items-center justify-between gap-2 rounded-xl bg-background/70 p-3 text-xs">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-primary">
                      {patientMap[fu.patientId]?.name || 'Patient'}
                    </p>
                    <p className="text-text/60">{fu.treatment} • {formatDate(fu.nextDate)}</p>
                  </div>
                  <StatusBadge value={fu.status} />
                </li>
              ))}
              {pendingFollowUps.length === 0 && (
                <p className="py-6 text-center text-xs text-text/55">All follow-ups completed.</p>
              )}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
