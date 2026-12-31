import { useMemo, useState } from 'react';
import { Eye, Pencil, Plus } from 'lucide-react';
import AccessRestricted from '../../../components/portal/AccessRestricted.jsx';
import Modal from '../../../components/portal/Modal.jsx';
import SearchBar from '../../../components/portal/SearchBar.jsx';
import ToothChart from '../../../components/portal/ToothChart.jsx';
import { hasPermission } from '../../../data/permissions.js';
import { formatDate, getTodayISO } from '../../../utils/portalUtils.js';

export default function TreatmentRecordsModule({
  role,
  currentUser,
  records,
  patients,
  doctors,
  onAddRecord,
  onUpdateRecord,
}) {
  const canEdit = hasPermission(role, 'createTreatmentRecords');
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [form, setForm] = useState({
    patientId: '',
    doctorId: '',
    date: getTodayISO(),
    diagnosis: '',
    treatmentPlan: '',
    notes: '',
    prescription: '',
    teethMap: {},
  });

  const patientMap = useMemo(() => Object.fromEntries(patients.map((p) => [p.id, p])), [patients]);
  const doctorMap = useMemo(() => Object.fromEntries(doctors.map((d) => [d.id, d.name])), [doctors]);

  if (!canEdit) {
    return (
      <AccessRestricted
        role={role}
        message="Receptionists cannot access, create, or modify clinical diagnosis, tooth charts, treatment records, or prescriptions."
      />
    );
  }

  const defaultDoctorId = role === 'doctor' ? currentUser.doctorId : doctors[0]?.id || 'doc-1';

  const filtered = records.filter((r) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const pName = patientMap[r.patientId]?.name?.toLowerCase() || '';
    return pName.includes(q) || r.diagnosis.toLowerCase().includes(q) || r.treatmentPlan.toLowerCase().includes(q);
  });

  const openAdd = () => {
    setEditing(null);
    setForm({
      patientId: patients[0]?.id || '',
      doctorId: defaultDoctorId,
      date: getTodayISO(),
      diagnosis: '',
      treatmentPlan: '',
      notes: '',
      prescription: '',
      teethMap: {},
    });
    setModalOpen(true);
  };

  const openEdit = (rec) => {
    setEditing(rec);
    setForm({
      patientId: rec.patientId,
      doctorId: rec.doctorId,
      date: rec.date,
      diagnosis: rec.diagnosis,
      treatmentPlan: rec.treatmentPlan,
      notes: rec.notes || '',
      prescription: rec.prescription || '',
      teethMap: { ...(rec.teethMap || {}) },
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.patientId || !form.diagnosis.trim()) return;
    const payload = {
      ...form,
      doctorId: role === 'admin' ? form.doctorId || defaultDoctorId : defaultDoctorId,
    };
    if (editing) onUpdateRecord(editing.id, payload, currentUser);
    else onAddRecord(payload, currentUser);
    setModalOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar value={query} onChange={setQuery} placeholder="Search diagnosis, patient, plan..." />
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90 cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          New Treatment Record
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {filtered.length === 0 ? (
          <p className="col-span-full rounded-2xl border border-primary/10 bg-white p-8 text-center text-sm text-text/55">
            No treatment records found.
          </p>
        ) : (
          filtered.map((rec) => (
            <article key={rec.id} className="flex min-w-0 flex-col justify-between rounded-2xl border border-primary/10 bg-white p-5 shadow-xs">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-base font-semibold text-primary">
                      {patientMap[rec.patientId]?.name || 'Patient'}
                    </h3>
                    <p className="text-xs text-text/55">
                      {formatDate(rec.date)} • {doctorMap[rec.doctorId] || 'Doctor'}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setViewing(rec)}
                      aria-label="View treatment record"
                      className="rounded-lg border border-primary/15 p-1.5 text-primary hover:bg-background cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openEdit(rec)}
                      aria-label="Edit treatment record"
                      className="rounded-lg border border-primary/15 p-1.5 text-primary hover:bg-background cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <dl className="mt-4 space-y-2 text-xs">
                  <div>
                    <dt className="font-semibold text-primary">Diagnosis</dt>
                    <dd className="text-text/80">{rec.diagnosis}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-primary">Treatment Plan</dt>
                    <dd className="text-text/80">{rec.treatmentPlan}</dd>
                  </div>
                  {rec.prescription && (
                    <div className="rounded-xl bg-background p-2.5">
                      <dt className="font-semibold text-primary">Prescription</dt>
                      <dd className="text-text/75">{rec.prescription}</dd>
                    </div>
                  )}
                </dl>
              </div>
              <p className="mt-3 text-[11px] font-medium text-accent">
                Teeth marked: {Object.keys(rec.teethMap || {}).length}
              </p>
            </article>
          ))
        )}
      </div>

      {/* Create / Edit Modal with Tooth Chart */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Treatment Record' : 'New Digital Treatment Record'}
        maxWidth="max-w-3xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-primary">Patient *</label>
              <select
                value={form.patientId}
                onChange={(e) => setForm({ ...form, patientId: e.target.value })}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm"
              >
                {patients.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Date</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm"
              />
            </div>
            {role === 'admin' && (
              <div>
                <label className="text-xs font-semibold text-primary">Doctor</label>
                <select
                  value={form.doctorId}
                  onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm"
                >
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <ToothChart value={form.teethMap} onChange={(next) => setForm({ ...form, teethMap: next })} />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-primary">Diagnosis *</label>
              <textarea
                rows="2"
                required
                value={form.diagnosis}
                onChange={(e) => setForm({ ...form, diagnosis: e.target.value })}
                className="mt-1 w-full rounded-xl border border-primary/15 p-3 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Treatment Plan</label>
              <textarea
                rows="2"
                value={form.treatmentPlan}
                onChange={(e) => setForm({ ...form, treatmentPlan: e.target.value })}
                className="mt-1 w-full rounded-xl border border-primary/15 p-3 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Prescription</label>
              <textarea
                rows="2"
                value={form.prescription}
                onChange={(e) => setForm({ ...form, prescription: e.target.value })}
                placeholder="Demo prescription note only..."
                className="mt-1 w-full rounded-xl border border-primary/15 p-3 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Clinical Notes</label>
              <textarea
                rows="2"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="mt-1 w-full rounded-xl border border-primary/15 p-3 text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-primary/15 px-4 py-2 text-sm text-primary cursor-pointer">Cancel</button>
            <button type="submit" className="rounded-xl bg-primary px-5 py-2 text-sm font-medium text-white cursor-pointer">{editing ? 'Update Record' : 'Save Record'}</button>
          </div>
        </form>
      </Modal>

      {/* View Full Record Modal */}
      <Modal open={Boolean(viewing)} onClose={() => setViewing(null)} title="Treatment Record Details" maxWidth="max-w-3xl">
        {viewing && (
          <div className="space-y-4">
            <div className="flex flex-wrap justify-between gap-2 text-sm">
              <p className="font-semibold text-primary">{patientMap[viewing.patientId]?.name}</p>
              <p className="text-text/60">{formatDate(viewing.date)} • {doctorMap[viewing.doctorId]}</p>
            </div>
            <ToothChart value={viewing.teethMap} readOnly />
            <div className="grid gap-3 sm:grid-cols-2 text-sm">
              <div className="rounded-xl bg-background p-3">
                <p className="text-xs font-semibold text-primary">Diagnosis</p>
                <p className="mt-1 text-text/80">{viewing.diagnosis}</p>
              </div>
              <div className="rounded-xl bg-background p-3">
                <p className="text-xs font-semibold text-primary">Treatment Plan</p>
                <p className="mt-1 text-text/80">{viewing.treatmentPlan}</p>
              </div>
              <div className="rounded-xl bg-background p-3">
                <p className="text-xs font-semibold text-primary">Prescription</p>
                <p className="mt-1 text-text/80">{viewing.prescription || '—'}</p>
              </div>
              <div className="rounded-xl bg-background p-3">
                <p className="text-xs font-semibold text-primary">Clinical Notes</p>
                <p className="mt-1 text-text/80">{viewing.notes || '—'}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
