import { useMemo, useState } from 'react';
import { Pencil, Plus } from 'lucide-react';
import DataTable from '../../../components/portal/DataTable.jsx';
import Modal from '../../../components/portal/Modal.jsx';
import StatusBadge from '../../../components/portal/StatusBadge.jsx';

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  shift: 'Mon–Sat • Morning & Evening',
  assignedDoctorId: '',
  password: '',
  permissions: {
    viewPatients: true,
    bookAppointments: true,
    checkInPatients: true,
    manageBilling: true,
    manageFollowUps: true,
  },
};

export default function ReceptionistsModule({
  role,
  currentUser,
  receptionists,
  doctors,
  onAddReceptionist,
  onUpdateReceptionist,
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const doctorMap = useMemo(() => Object.fromEntries(doctors.map((d) => [d.id, d.name])), [doctors]);
  const defaultDoctorId = role === 'doctor' ? currentUser.doctorId : doctors[0]?.id || 'doc-1';

  const openAdd = () => {
    setEditing(null);
    setForm({ ...EMPTY, assignedDoctorId: defaultDoctorId });
    setModalOpen(true);
  };

  const openEdit = (rec) => {
    setEditing(rec);
    setForm({
      name: rec.name,
      email: rec.email,
      phone: rec.phone || '',
      shift: rec.shift || '',
      assignedDoctorId: rec.assignedDoctorId,
      password: '',
      permissions: { ...EMPTY.permissions, ...(rec.permissions || {}) },
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    const assignedDoctorId = role === 'doctor' ? currentUser.doctorId : form.assignedDoctorId || defaultDoctorId;
    if (editing) {
      const { password, ...rest } = form;
      onUpdateReceptionist(editing.id, { ...rest, assignedDoctorId }, currentUser);
    } else {
      onAddReceptionist({ ...form, assignedDoctorId }, currentUser);
    }
    setModalOpen(false);
  };

  const columns = [
    { key: 'name', label: 'Receptionist', render: (r) => <div><p className="font-semibold text-primary">{r.name}</p><p className="text-xs text-text/55">{r.email}</p></div> },
    { key: 'phone', label: 'Phone' },
    { key: 'assignedDoctorId', label: 'Assigned Doctor', render: (r) => doctorMap[r.assignedDoctorId] || '—' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge value={r.status} /> },
    {
      key: 'actions',
      label: 'Actions',
      render: (r) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => openEdit(r)}
            aria-label={`Edit ${r.name}`}
            className="rounded-lg border border-primary/15 p-1.5 text-primary hover:bg-background cursor-pointer"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() =>
              onUpdateReceptionist(r.id, { status: r.status === 'active' ? 'inactive' : 'active' }, currentUser)
            }
            className="rounded-lg border border-primary/15 px-2.5 py-1 text-xs font-medium text-primary hover:bg-background cursor-pointer"
          >
            {r.status === 'active' ? 'Deactivate' : 'Activate'}
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-text/70">
          {role === 'admin'
            ? 'No public demo receptionist account exists by default. Create one here to test receptionist login.'
            : 'Add and manage your own assigned receptionist account and permissions.'}
        </p>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90 cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Receptionist
        </button>
      </div>

      <DataTable
        columns={columns}
        rows={receptionists}
        emptyMessage="No receptionist accounts created yet. Click 'Add Receptionist' to create one."
      />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Receptionist' : 'Create Receptionist Account'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-primary">Full Name *</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Login Email *</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Phone</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
            </div>
            {role === 'admin' && (
              <div>
                <label className="text-xs font-semibold text-primary">Assign to Doctor *</label>
                <select value={form.assignedDoctorId} onChange={(e) => setForm({ ...form, assignedDoctorId: e.target.value })} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm">
                  {doctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
              </div>
            )}
            {!editing && (
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-primary">Demo Password</label>
                <input
                  type="text"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="AlShifa@Recep123"
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm"
                />
              </div>
            )}
          </div>

          <div className="rounded-xl border border-primary/10 bg-background/60 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-primary">Allowed Permissions</p>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-2 text-xs">
              {[
                ['viewPatients', 'View assigned patients'],
                ['bookAppointments', 'Book & reschedule appointments'],
                ['checkInPatients', 'Mark patient check-in'],
                ['manageBilling', 'Create bills & record payments'],
                ['manageFollowUps', 'Update follow-up status'],
              ].map(([key, label]) => (
                <label key={key} className="inline-flex items-center gap-2 text-text/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(form.permissions[key])}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        permissions: { ...form.permissions, [key]: e.target.checked },
                      })
                    }
                    className="rounded border-primary/30 text-primary"
                  />
                  {label}
                </label>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-text/55">
              Clinical diagnosis, prescriptions, and treatment records are always blocked for receptionists.
            </p>
          </div>

          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-primary/15 px-4 py-2 text-sm text-primary cursor-pointer">Cancel</button>
            <button type="submit" className="rounded-xl bg-primary px-5 py-2 text-sm font-medium text-white cursor-pointer">
              {editing ? 'Save Changes' : 'Create Receptionist'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
