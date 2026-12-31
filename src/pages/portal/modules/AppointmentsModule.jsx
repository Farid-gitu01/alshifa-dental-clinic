import { useMemo, useState } from 'react';
import { Calendar, List, Pencil, Plus } from 'lucide-react';
import DataTable from '../../../components/portal/DataTable.jsx';
import Modal from '../../../components/portal/Modal.jsx';
import SearchBar from '../../../components/portal/SearchBar.jsx';
import StatusBadge from '../../../components/portal/StatusBadge.jsx';
import { TREATMENT_TYPES } from '../../../data/portalDemoData.js';
import { formatDate, getTodayISO } from '../../../utils/portalUtils.js';

const STATUSES = ['Scheduled', 'Checked-In', 'Completed', 'Cancelled'];
const TIMES = ['10:00 AM', '10:30 AM', '11:30 AM', '12:30 PM', '01:00 PM', '05:00 PM', '05:30 PM', '06:30 PM', '07:30 PM', '08:30 PM', '09:30 PM'];

export default function AppointmentsModule({
  role,
  currentUser,
  appointments,
  patients,
  doctors,
  onAddAppointment,
  onUpdateAppointment,
}) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewMode, setViewMode] = useState('list');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    patientId: '',
    doctorId: '',
    date: getTodayISO(),
    time: '10:30 AM',
    treatment: TREATMENT_TYPES[0],
    status: 'Scheduled',
    notes: '',
  });

  const patientMap = useMemo(() => Object.fromEntries(patients.map((p) => [p.id, p])), [patients]);
  const doctorMap = useMemo(() => Object.fromEntries(doctors.map((d) => [d.id, d.name])), [doctors]);

  const defaultDoctorId =
    role === 'doctor'
      ? currentUser.doctorId
      : role === 'receptionist'
        ? currentUser.assignedDoctorId
        : doctors[0]?.id || 'doc-1';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return appointments
      .filter((a) => (statusFilter === 'All' ? true : a.status === statusFilter))
      .filter((a) => {
        if (!q) return true;
        const pName = patientMap[a.patientId]?.name?.toLowerCase() || '';
        return pName.includes(q) || a.treatment.toLowerCase().includes(q) || a.date.includes(q);
      })
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [appointments, statusFilter, query, patientMap]);

  const groupedByDate = useMemo(() => {
    const map = {};
    filtered.forEach((apt) => {
      if (!map[apt.date]) map[apt.date] = [];
      map[apt.date].push(apt);
    });
    return Object.entries(map).sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  const openAdd = () => {
    setEditing(null);
    setForm({
      patientId: patients[0]?.id || '',
      doctorId: defaultDoctorId,
      date: getTodayISO(),
      time: '10:30 AM',
      treatment: TREATMENT_TYPES[0],
      status: 'Scheduled',
      notes: '',
    });
    setModalOpen(true);
  };

  const openEdit = (apt) => {
    setEditing(apt);
    setForm({
      patientId: apt.patientId,
      doctorId: apt.doctorId,
      date: apt.date,
      time: apt.time,
      treatment: apt.treatment,
      status: apt.status,
      notes: apt.notes || '',
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.patientId || !form.date) return;
    const payload = {
      ...form,
      doctorId: role === 'admin' ? form.doctorId || defaultDoctorId : defaultDoctorId,
    };
    if (editing) onUpdateAppointment(editing.id, payload, currentUser);
    else onAddAppointment(payload, currentUser);
    setModalOpen(false);
  };

  const columns = [
    { key: 'date', label: 'Date / Time', render: (r) => <div><p className="font-semibold text-primary">{formatDate(r.date)}</p><p className="text-xs text-text/55">{r.time}</p></div> },
    { key: 'patient', label: 'Patient', render: (r) => patientMap[r.patientId]?.name || '—' },
    { key: 'treatment', label: 'Treatment' },
    ...(role === 'admin'
      ? [{ key: 'doctorId', label: 'Doctor', render: (r) => doctorMap[r.doctorId] || '—' }]
      : []),
    { key: 'status', label: 'Status', render: (r) => <StatusBadge value={r.status} /> },
    {
      key: 'actions',
      label: 'Actions',
      render: (r) => (
        <div className="flex flex-wrap items-center gap-1.5">
          {r.status === 'Scheduled' && (
            <button
              type="button"
              onClick={() => onUpdateAppointment(r.id, { status: 'Checked-In' }, currentUser)}
              className="rounded-lg bg-accent/15 px-2.5 py-1 text-xs font-medium text-primary hover:bg-accent/25 cursor-pointer"
            >
              Check In
            </button>
          )}
          {r.status !== 'Completed' && r.status !== 'Cancelled' && (
            <button
              type="button"
              onClick={() => onUpdateAppointment(r.id, { status: 'Cancelled' }, currentUser)}
              className="rounded-lg border border-red-200 px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer"
            >
              Cancel
            </button>
          )}
          <button
            type="button"
            onClick={() => openEdit(r)}
            aria-label={`Edit appointment ${r.id}`}
            className="rounded-lg border border-primary/15 p-1.5 text-primary hover:bg-background cursor-pointer"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <SearchBar value={query} onChange={setQuery} placeholder="Search patient, treatment, date..." />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter appointments by status"
            className="min-h-[42px] rounded-xl border border-primary/15 bg-white px-3 text-sm text-text focus:border-accent focus:outline-none"
          >
            <option value="All">All Statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-primary/15 bg-white p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer ${viewMode === 'list' ? 'bg-primary text-white' : 'text-text/70'}`}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              List
            </button>
            <button
              type="button"
              onClick={() => setViewMode('calendar')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer ${viewMode === 'calendar' ? 'bg-primary text-white' : 'text-text/70'}`}
            >
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              Calendar
            </button>
          </div>
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90 cursor-pointer"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            New Appointment
          </button>
        </div>
      </div>

      {viewMode === 'list' ? (
        <DataTable columns={columns} rows={filtered} emptyMessage="No appointments match the current filter." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groupedByDate.length === 0 ? (
            <p className="col-span-full rounded-2xl border border-primary/10 bg-white p-8 text-center text-sm text-text/55">
              No appointments to show in calendar view.
            </p>
          ) : (
            groupedByDate.map(([date, list]) => (
              <div key={date} className="rounded-2xl border border-primary/10 bg-white p-4 shadow-xs">
                <p className="border-b border-primary/10 pb-2 font-display text-sm font-semibold text-primary">
                  {formatDate(date)} ({list.length})
                </p>
                <ul className="mt-3 space-y-2.5">
                  {list.map((apt) => (
                    <li key={apt.id} className="rounded-xl bg-background/70 p-3 text-xs">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-semibold text-primary">{patientMap[apt.patientId]?.name || '—'}</p>
                        <StatusBadge value={apt.status} />
                      </div>
                      <p className="mt-1 text-text/70">{apt.time} • {apt.treatment}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Reschedule / Edit Appointment' : 'Book Appointment'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-primary">Patient *</label>
              <select
                value={form.patientId}
                onChange={(e) => setForm({ ...form, patientId: e.target.value })}
                required
                className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm focus:border-accent focus:outline-none"
              >
                {patients.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            {role === 'admin' && (
              <div>
                <label className="text-xs font-semibold text-primary">Doctor *</label>
                <select
                  value={form.doctorId}
                  onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm focus:border-accent focus:outline-none"
                >
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>
            )}
            <div>
              <label className="text-xs font-semibold text-primary">Date *</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                required
                className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Time *</label>
              <select
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm focus:border-accent focus:outline-none"
              >
                {TIMES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Treatment</label>
              <select
                value={form.treatment}
                onChange={(e) => setForm({ ...form, treatment: e.target.value })}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm focus:border-accent focus:outline-none"
              >
                {TREATMENT_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm focus:border-accent focus:outline-none"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-primary">Notes</label>
            <textarea
              rows="2"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="mt-1 w-full rounded-xl border border-primary/15 p-3 text-sm focus:border-accent focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-primary/15 px-4 py-2 text-sm text-primary cursor-pointer">
              Cancel
            </button>
            <button type="submit" className="rounded-xl bg-primary px-5 py-2 text-sm font-medium text-white hover:bg-primary/90 cursor-pointer">
              {editing ? 'Update Appointment' : 'Book Appointment'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
