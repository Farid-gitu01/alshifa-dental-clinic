import { useMemo, useState } from 'react';
import { Eye, Pencil, Plus } from 'lucide-react';
import DataTable from '../../../components/portal/DataTable.jsx';
import Modal from '../../../components/portal/Modal.jsx';
import SearchBar from '../../../components/portal/SearchBar.jsx';
import { formatDate } from '../../../utils/portalUtils.js';

const EMPTY_FORM = {
  name: '',
  age: '',
  gender: 'Male',
  phone: '',
  address: '',
  medicalHistory: '',
  doctorId: '',
};

export default function PatientsModule({
  role,
  currentUser,
  patients,
  doctors,
  onAddPatient,
  onUpdatePatient,
}) {
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  const isReceptionist = role === 'receptionist';
  const defaultDoctorId =
    role === 'doctor'
      ? currentUser.doctorId
      : role === 'receptionist'
        ? currentUser.assignedDoctorId
        : doctors[0]?.id || 'doc-1';

  const doctorMap = useMemo(() => Object.fromEntries(doctors.map((d) => [d.id, d.name])), [doctors]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return patients;
    return patients.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        String(p.phone).includes(q) ||
        (p.address || '').toLowerCase().includes(q)
    );
  }, [patients, query]);

  const openAdd = () => {
    setEditing(null);
    setForm({ ...EMPTY_FORM, doctorId: defaultDoctorId });
    setError('');
    setModalOpen(true);
  };

  const openEdit = (patient) => {
    setEditing(patient);
    setForm({
      name: patient.name,
      age: String(patient.age || ''),
      gender: patient.gender || 'Male',
      phone: patient.phone,
      address: patient.address || '',
      medicalHistory: patient.medicalHistory || '',
      doctorId: patient.doctorId || defaultDoctorId,
    });
    setError('');
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Patient name and phone number are required.');
      return;
    }
    const payload = {
      name: form.name.trim(),
      age: Number(form.age) || 0,
      gender: form.gender,
      phone: form.phone.trim(),
      address: form.address.trim(),
      doctorId: role === 'admin' ? form.doctorId || defaultDoctorId : defaultDoctorId,
      ...(isReceptionist ? {} : { medicalHistory: form.medicalHistory.trim() }),
    };

    if (editing) {
      onUpdatePatient(editing.id, payload, currentUser);
    } else {
      onAddPatient({ ...payload, medicalHistory: isReceptionist ? 'To be recorded by doctor.' : payload.medicalHistory }, currentUser);
    }
    setModalOpen(false);
  };

  const columns = [
    { key: 'name', label: 'Patient Name', render: (r) => <span className="font-semibold text-primary">{r.name}</span> },
    { key: 'age', label: 'Age / Gender', render: (r) => `${r.age || '—'} / ${r.gender || '—'}` },
    { key: 'phone', label: 'Phone' },
    ...(role === 'admin'
      ? [{ key: 'doctorId', label: 'Assigned Doctor', render: (r) => doctorMap[r.doctorId] || '—' }]
      : []),
    { key: 'createdAt', label: 'Registered', render: (r) => formatDate(r.createdAt) },
    {
      key: 'actions',
      label: 'Actions',
      render: (r) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewing(r)}
            title="View profile"
            aria-label={`View ${r.name}`}
            className="rounded-lg border border-primary/15 p-1.5 text-primary hover:bg-background cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => openEdit(r)}
            title="Edit patient"
            aria-label={`Edit ${r.name}`}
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
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar value={query} onChange={setQuery} placeholder="Search patients by name, phone..." />
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90 cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Patient
        </button>
      </div>

      <DataTable columns={columns} rows={filtered} emptyMessage="No matching patients found." />

      {/* Add / Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Patient' : 'Register New Patient'}
        subtitle={isReceptionist ? 'Basic information only — clinical history restricted to doctor.' : 'Demo patient record (local state only).'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-primary">Full Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm focus:border-accent focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Phone Number *</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm focus:border-accent focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Age</label>
              <input
                type="number"
                min="0"
                max="120"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Gender</label>
              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm focus:border-accent focus:outline-none"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {role === 'admin' && (
            <div>
              <label className="text-xs font-semibold text-primary">Assigned Doctor</label>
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
            <label className="text-xs font-semibold text-primary">Address</label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm focus:border-accent focus:outline-none"
            />
          </div>

          {!isReceptionist && (
            <div>
              <label className="text-xs font-semibold text-primary">Medical History</label>
              <textarea
                rows="3"
                value={form.medicalHistory}
                onChange={(e) => setForm({ ...form, medicalHistory: e.target.value })}
                className="mt-1 w-full rounded-xl border border-primary/15 p-3 text-sm focus:border-accent focus:outline-none"
              />
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-primary/15 px-4 py-2 text-sm font-medium text-primary hover:bg-background cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-primary px-5 py-2 text-sm font-medium text-white hover:bg-primary/90 cursor-pointer"
            >
              {editing ? 'Save Changes' : 'Save Patient'}
            </button>
          </div>
        </form>
      </Modal>

      {/* View Profile Modal */}
      <Modal
        open={Boolean(viewing)}
        onClose={() => setViewing(null)}
        title={viewing?.name || 'Patient Profile'}
        subtitle={`Registered: ${formatDate(viewing?.createdAt)}`}
      >
        {viewing && (
          <dl className="grid gap-4 sm:grid-cols-2 text-sm">
            <div>
              <dt className="text-xs text-text/55">Phone</dt>
              <dd className="font-medium text-primary">{viewing.phone}</dd>
            </div>
            <div>
              <dt className="text-xs text-text/55">Age / Gender</dt>
              <dd className="font-medium text-primary">{viewing.age} / {viewing.gender}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-text/55">Address</dt>
              <dd className="font-medium text-text">{viewing.address || '—'}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-text/55">Assigned Doctor</dt>
              <dd className="font-medium text-primary">{doctorMap[viewing.doctorId] || '—'}</dd>
            </div>
            {!isReceptionist && (
              <div className="sm:col-span-2 rounded-xl bg-background p-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-primary">Medical History</dt>
                <dd className="mt-1.5 text-sm text-text/80">{viewing.medicalHistory || 'No medical history recorded.'}</dd>
              </div>
            )}
          </dl>
        )}
      </Modal>
    </div>
  );
}
