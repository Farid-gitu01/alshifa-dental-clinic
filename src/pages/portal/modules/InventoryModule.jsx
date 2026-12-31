import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import DataTable from '../../../components/portal/DataTable.jsx';
import Modal from '../../../components/portal/Modal.jsx';
import SearchBar from '../../../components/portal/SearchBar.jsx';
import StatCard from '../../../components/portal/StatCard.jsx';
import StatusBadge from '../../../components/portal/StatusBadge.jsx';
import { formatDate, getTodayISO, isExpired, isExpiringSoon } from '../../../utils/portalUtils.js';

const EMPTY = { name: '', category: 'Hygiene & Safety', quantity: 0, minStock: 5, unit: 'Units', expiryDate: getTodayISO(), supplier: '' };

export default function InventoryModule({ currentUser, inventory, onAdd, onUpdate, onDelete }) {
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const lowStockCount = inventory.filter((i) => i.quantity <= i.minStock).length;
  const expiringCount = inventory.filter((i) => isExpiringSoon(i.expiryDate) || isExpired(i.expiryDate)).length;

  const filtered = inventory.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
  });

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({ ...item });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const payload = { ...form, quantity: Number(form.quantity) || 0, minStock: Number(form.minStock) || 0 };
    if (editing) onUpdate(editing.id, payload, currentUser);
    else onAdd(payload, currentUser);
    setModalOpen(false);
  };

  const columns = [
    { key: 'name', label: 'Item Name', render: (r) => <div><p className="font-semibold text-primary">{r.name}</p><p className="text-xs text-text/55">{r.category}</p></div> },
    {
      key: 'quantity',
      label: 'Stock Qty',
      render: (r) => (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onUpdate(r.id, { quantity: Math.max(0, r.quantity - 1) }, currentUser)}
            className="h-6 w-6 rounded border border-primary/20 text-xs font-bold text-primary hover:bg-background cursor-pointer"
          >
            -
          </button>
          <span className="min-w-[44px] text-center font-semibold">{r.quantity} {r.unit}</span>
          <button
            type="button"
            onClick={() => onUpdate(r.id, { quantity: r.quantity + 1 }, currentUser)}
            className="h-6 w-6 rounded border border-primary/20 text-xs font-bold text-primary hover:bg-background cursor-pointer"
          >
            +
          </button>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Stock Status',
      render: (r) => <StatusBadge value={r.quantity <= r.minStock ? 'Low Stock' : 'In Stock'} />,
    },
    {
      key: 'expiryDate',
      label: 'Expiry',
      render: (r) => (
        <div className="flex items-center gap-2">
          <span>{formatDate(r.expiryDate)}</span>
          {isExpired(r.expiryDate) ? (
            <StatusBadge value="Expired" />
          ) : isExpiringSoon(r.expiryDate) ? (
            <StatusBadge value="Expiring" />
          ) : null}
        </div>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (r) => (
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={() => openEdit(r)} aria-label={`Edit ${r.name}`} className="rounded-lg border border-primary/15 p-1.5 text-primary hover:bg-background cursor-pointer">
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => onDelete(r.id, currentUser)} aria-label={`Delete ${r.name}`} className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50 cursor-pointer">
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total SKUs" value={inventory.length} />
        <StatCard label="Low-Stock Alerts" value={lowStockCount} tone={lowStockCount > 0 ? 'danger' : 'accent'} />
        <StatCard label="Expiring Soon / Expired" value={expiringCount} tone={expiringCount > 0 ? 'warning' : 'accent'} />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar value={query} onChange={setQuery} placeholder="Search dental supplies..." />
        <button type="button" onClick={openAdd} className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-white cursor-pointer">
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Supply
        </button>
      </div>

      <DataTable columns={columns} rows={filtered} />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Supply Item' : 'Add Dental Supply'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-primary">Item Name *</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Category</label>
              <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Unit</label>
              <input value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Quantity</label>
              <input type="number" min="0" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Low-Stock Threshold</label>
              <input type="number" min="0" value={form.minStock} onChange={(e) => setForm({ ...form, minStock: e.target.value })} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Expiry Date</label>
              <input type="date" value={form.expiryDate} onChange={(e) => setForm({ ...form, expiryDate: e.target.value })} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Supplier</label>
              <input value={form.supplier} onChange={(e) => setForm({ ...form, supplier: e.target.value })} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-primary/15 px-4 py-2 text-sm text-primary cursor-pointer">Cancel</button>
            <button type="submit" className="rounded-xl bg-primary px-5 py-2 text-sm font-medium text-white cursor-pointer">{editing ? 'Save Changes' : 'Add Item'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
