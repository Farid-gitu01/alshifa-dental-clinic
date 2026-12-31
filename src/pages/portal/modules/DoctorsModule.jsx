import { useState } from 'react';
import { Pencil, Plus } from 'lucide-react';
import DataTable from '../../../components/portal/DataTable.jsx';
import Modal from '../../../components/portal/Modal.jsx';
import StatusBadge from '../../../components/portal/StatusBadge.jsx';

const EMPTY = { name: '', email: '', phone: '', qualification: 'B.D.S.', experience: '', schedule: '', password: '' };

export default function DoctorsModule({ currentUser, doctors, onAddDoctor, onUpdateDoctor }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY);
    setModalOpen(true);
  };

  const openEdit = (doc) => {
    setEditing(doc);
    setForm({
      name: doc.name,
      email: doc.email,
      phone: doc.phone,
      qualification: doc.qualification,
      experience: doc.experience,
      schedule: doc.schedule || '',
      password: '',
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    if (editing) {
      const { password, ...rest } = form;
      onUpdateDoctor(editing.id, rest, currentUser);
    } else {
      onAddDoctor(form, currentUser);
    }
    setModalOpen(false);
  };

  const columns = [
    { key: 'name', label: 'Doctor', render: (r) => <div><p className="font-semibold text-primary">{r.name}</p><p className="text-xs text-text/55">{r.email}</p></div> },
    { key: 'qualification', label: 'Qualification' },
    { key: 'experience', label: 'Experience' },
    { key: 'phone', label: 'Phone' },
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
              onUpdateDoctor(r.id, { status: r.status === 'active' ? 'inactive' : 'active' }, currentUser)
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
        <p className="text-sm text-text/70">Manage clinic doctors and their demo portal login status.</p>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90 cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Doctor
        </button>
      </div>

      <DataTable columns={columns} rows={doctors} />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Doctor Profile' : 'Add Doctor Account'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-primary">Full Name *</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Email *</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Phone</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Qualification</label>
              <input value={form.qualification} onChange={(e) => setForm({ ...form, qualification: e.target.value })} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Experience</label>
              <input value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
            </div>
            {!editing && (
              <div>
                <label className="text-xs font-semibold text-primary">Demo Password</label>
                <input type="text" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="AlShifa@Doctor123" className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
              </div>
            )}
          </div>
          <div>
            <label className="text-xs font-semibold text-primary">Schedule</label>
            <input value={form.schedule} onChange={(e) => setForm({ ...form, schedule: e.target.value })} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-primary/15 px-4 py-2 text-sm text-primary cursor-pointer">Cancel</button>
            <button type="submit" className="rounded-xl bg-primary px-5 py-2 text-sm font-medium text-white cursor-pointer">{editing ? 'Save Changes' : 'Create Doctor'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
