import { useMemo, useState } from 'react';
import { MessageCircle, Plus } from 'lucide-react';
import DataTable from '../../../components/portal/DataTable.jsx';
import Modal from '../../../components/portal/Modal.jsx';
import StatusBadge from '../../../components/portal/StatusBadge.jsx';
import { PORTAL_CLINIC, TREATMENT_TYPES } from '../../../data/portalDemoData.js';
import { buildPatientWhatsAppUrl, formatDate, getTodayISO } from '../../../utils/portalUtils.js';

const STATUSES = ['Upcoming', 'Pending', 'Completed'];

export default function FollowUpsModule({
  role,
  currentUser,
  followUps,
  patients,
  doctors,
  onAddFollowUp,
  onUpdateFollowUp,
}) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    patientId: '',
    doctorId: '',
    treatment: TREATMENT_TYPES[0],
    nextDate: getTodayISO(),
    status: 'Upcoming',
    notes: '',
  });

  const patientMap = useMemo(() => Object.fromEntries(patients.map((p) => [p.id, p])), [patients]);
  const defaultDoctorId =
    role === 'doctor'
      ? currentUser.doctorId
      : role === 'receptionist'
        ? currentUser.assignedDoctorId
        : doctors[0]?.id || 'doc-1';

  const filtered = followUps
    .filter((f) => (statusFilter === 'All' ? true : f.status === statusFilter))
    .sort((a, b) => a.nextDate.localeCompare(b.nextDate));

  const openAdd = () => {
    setForm({
      patientId: patients[0]?.id || '',
      doctorId: defaultDoctorId,
      treatment: TREATMENT_TYPES[0],
      nextDate: getTodayISO(),
      status: 'Upcoming',
      notes: '',
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.patientId || !form.nextDate) return;
    onAddFollowUp({ ...form, doctorId: role === 'admin' ? form.doctorId : defaultDoctorId }, currentUser);
    setModalOpen(false);
  };

  const columns = [
    { key: 'patient', label: 'Patient', render: (r) => <span className="font-semibold text-primary">{patientMap[r.patientId]?.name || '—'}</span> },
    { key: 'treatment', label: 'Treatment' },
    { key: 'nextDate', label: 'Next Date', render: (r) => formatDate(r.nextDate) },
    { key: 'notes', label: 'Notes', render: (r) => <span className="text-xs text-text/70">{r.notes || '—'}</span> },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge value={r.status} /> },
    {
      key: 'actions',
      label: 'Actions',
      render: (r) => {
        const patient = patientMap[r.patientId];
        const waUrl = patient
          ? buildPatientWhatsAppUrl(
              patient.phone,
              `Hello ${patient.name}, follow-up reminder from ${PORTAL_CLINIC.name} for your ${r.treatment} scheduled on ${formatDate(r.nextDate)}.`
            )
          : null;
        return (
          <div className="flex flex-wrap items-center gap-1.5">
            {r.status !== 'Completed' && (
              <button
                type="button"
                onClick={() => onUpdateFollowUp(r.id, { status: 'Completed' }, currentUser)}
                className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800 hover:bg-emerald-100 cursor-pointer"
              >
                Mark Done
              </button>
            )}
            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${patient?.name}`}
                className="inline-flex items-center justify-center rounded-lg bg-[#25D366]/15 p-1.5 text-[#128C7E] hover:bg-[#25D366]/25"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {['All', ...STATUSES].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                statusFilter === status
                  ? 'border-primary bg-primary text-white'
                  : 'border-primary/15 bg-white text-text/75 hover:bg-background'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90 cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Follow-up
        </button>
      </div>

      <DataTable columns={columns} rows={filtered} emptyMessage="No follow-ups in this category." />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Schedule Follow-up">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-primary">Patient *</label>
              <select value={form.patientId} onChange={(e) => setForm({ ...form, patientId: e.target.value })} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm">
                {patients.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Next Date *</label>
              <input type="date" value={form.nextDate} onChange={(e) => setForm({ ...form, nextDate: e.target.value })} required className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Treatment</label>
              <select value={form.treatment} onChange={(e) => setForm({ ...form, treatment: e.target.value })} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm">
                {TREATMENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm">
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-primary">Notes</label>
            <textarea rows="2" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="mt-1 w-full rounded-xl border border-primary/15 p-3 text-sm" />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-primary/15 px-4 py-2 text-sm text-primary cursor-pointer">Cancel</button>
            <button type="submit" className="rounded-xl bg-primary px-5 py-2 text-sm font-medium text-white cursor-pointer">Save Follow-up</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
