import { useMemo, useState } from 'react';
import { IndianRupee, Plus, Printer } from 'lucide-react';
import DataTable from '../../../components/portal/DataTable.jsx';
import Modal from '../../../components/portal/Modal.jsx';
import ReceiptModal from '../../../components/portal/ReceiptModal.jsx';
import StatCard from '../../../components/portal/StatCard.jsx';
import StatusBadge from '../../../components/portal/StatusBadge.jsx';
import { formatCurrency, formatDate, getTodayISO } from '../../../utils/portalUtils.js';

export default function BillingModule({
  role,
  currentUser,
  bills,
  patients,
  doctors,
  onAddBill,
  onRecordPayment,
}) {
  const [billModalOpen, setBillModalOpen] = useState(false);
  const [payModalBill, setPayModalBill] = useState(null);
  const [receiptBill, setReceiptBill] = useState(null);
  const [payAmount, setPayAmount] = useState('');
  const [payMethod, setPayMethod] = useState('UPI');
  const [form, setForm] = useState({
    patientId: '',
    doctorId: '',
    date: getTodayISO(),
    description: '',
    totalAmount: '',
    paidAmount: '0',
    method: 'Cash',
  });

  const patientMap = useMemo(() => Object.fromEntries(patients.map((p) => [p.id, p])), [patients]);
  const doctorMap = useMemo(() => Object.fromEntries(doctors.map((d) => [d.id, d])), [doctors]);

  const defaultDoctorId =
    role === 'doctor'
      ? currentUser.doctorId
      : role === 'receptionist'
        ? currentUser.assignedDoctorId
        : doctors[0]?.id || 'doc-1';

  const totals = useMemo(() => {
    const billed = bills.reduce((s, b) => s + (Number(b.totalAmount) || 0), 0);
    const collected = bills.reduce((s, b) => s + (Number(b.paidAmount) || 0), 0);
    return { billed, collected, pending: Math.max(0, billed - collected) };
  }, [bills]);

  const openCreateBill = () => {
    setForm({
      patientId: patients[0]?.id || '',
      doctorId: defaultDoctorId,
      date: getTodayISO(),
      description: '',
      totalAmount: '',
      paidAmount: '0',
      method: 'UPI',
    });
    setBillModalOpen(true);
  };

  const handleCreateBill = (e) => {
    e.preventDefault();
    if (!form.patientId || !form.description.trim() || !form.totalAmount) return;
    onAddBill(
      {
        ...form,
        doctorId: role === 'admin' ? form.doctorId || defaultDoctorId : defaultDoctorId,
        totalAmount: Number(form.totalAmount),
        paidAmount: Number(form.paidAmount) || 0,
      },
      currentUser
    );
    setBillModalOpen(false);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (!payModalBill || !(Number(payAmount) > 0)) return;
    onRecordPayment(payModalBill.id, Number(payAmount), payMethod, currentUser);
    setPayModalBill(null);
    setPayAmount('');
  };

  const columns = [
    { key: 'invoiceNo', label: 'Invoice', render: (r) => <div><p className="font-semibold text-primary">{r.invoiceNo}</p><p className="text-xs text-text/55">{formatDate(r.date)}</p></div> },
    { key: 'patient', label: 'Patient', render: (r) => patientMap[r.patientId]?.name || '—' },
    { key: 'description', label: 'Description' },
    { key: 'totalAmount', label: 'Total', render: (r) => formatCurrency(r.totalAmount) },
    { key: 'paidAmount', label: 'Paid', render: (r) => <span className="font-medium text-emerald-700">{formatCurrency(r.paidAmount)}</span> },
    { key: 'balance', label: 'Balance', render: (r) => <span className="font-medium text-amber-700">{formatCurrency(Math.max(0, r.totalAmount - r.paidAmount))}</span> },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge value={r.status} /> },
    {
      key: 'actions',
      label: 'Actions',
      render: (r) => {
        const balance = Math.max(0, r.totalAmount - r.paidAmount);
        return (
          <div className="flex flex-wrap items-center gap-1.5">
            {balance > 0 && (
              <button
                type="button"
                onClick={() => {
                  setPayModalBill(r);
                  setPayAmount(String(balance));
                  setPayMethod(r.method || 'UPI');
                }}
                className="rounded-lg bg-accent/15 px-2.5 py-1 text-xs font-medium text-primary hover:bg-accent/25 cursor-pointer"
              >
                Record Pay
              </button>
            )}
            <button
              type="button"
              onClick={() => setReceiptBill(r)}
              aria-label={`Print receipt ${r.invoiceNo}`}
              className="rounded-lg border border-primary/15 p-1.5 text-primary hover:bg-background cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total Billed (Demo)" value={formatCurrency(totals.billed)} icon={IndianRupee} />
        <StatCard label="Collected (Demo)" value={formatCurrency(totals.collected)} icon={IndianRupee} tone="accent" />
        <StatCard label="Pending Balance (Demo)" value={formatCurrency(totals.pending)} icon={IndianRupee} tone="warning" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-text/60">Fictional sample billing records — no real invoices or payments are processed.</p>
        <button
          type="button"
          onClick={openCreateBill}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90 cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Create Bill
        </button>
      </div>

      <DataTable columns={columns} rows={bills} emptyMessage="No billing records yet." />

      {/* Create Bill Modal */}
      <Modal open={billModalOpen} onClose={() => setBillModalOpen(false)} title="Create Demo Bill">
        <form onSubmit={handleCreateBill} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-primary">Patient *</label>
              <select value={form.patientId} onChange={(e) => setForm({ ...form, patientId: e.target.value })} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm">
                {patients.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
            {role === 'admin' && (
              <div>
                <label className="text-xs font-semibold text-primary">Doctor</label>
                <select value={form.doctorId} onChange={(e) => setForm({ ...form, doctorId: e.target.value })} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm">
                  {doctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
              </div>
            )}
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-primary">Description / Treatment *</label>
              <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required placeholder="e.g., Teeth Cleaning (Demo)" className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Total Amount (₹) *</label>
              <input type="number" min="1" value={form.totalAmount} onChange={(e) => setForm({ ...form, totalAmount: e.target.value })} required className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Initial Paid (₹)</label>
              <input type="number" min="0" value={form.paidAmount} onChange={(e) => setForm({ ...form, paidAmount: e.target.value })} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Payment Method</label>
              <select value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm">
                <option value="Cash">Cash</option>
                <option value="UPI">UPI</option>
                <option value="Card">Card</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Date</label>
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm" />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setBillModalOpen(false)} className="rounded-xl border border-primary/15 px-4 py-2 text-sm text-primary cursor-pointer">Cancel</button>
            <button type="submit" className="rounded-xl bg-primary px-5 py-2 text-sm font-medium text-white cursor-pointer">Create Bill</button>
          </div>
        </form>
      </Modal>

      {/* Record Payment Modal */}
      <Modal open={Boolean(payModalBill)} onClose={() => setPayModalBill(null)} title="Record Payment" subtitle={payModalBill?.invoiceNo}>
        {payModalBill && (
          <form onSubmit={handlePaymentSubmit} className="space-y-4">
            <p className="text-sm text-text/75">
              Remaining Balance: <strong className="text-primary">{formatCurrency(Math.max(0, payModalBill.totalAmount - payModalBill.paidAmount))}</strong>
            </p>
            <div>
              <label className="text-xs font-semibold text-primary">Amount Received (₹)</label>
              <input
                type="number"
                min="1"
                max={Math.max(1, payModalBill.totalAmount - payModalBill.paidAmount)}
                value={payAmount}
                onChange={(e) => setPayAmount(e.target.value)}
                required
                className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-primary">Method</label>
              <select value={payMethod} onChange={(e) => setPayMethod(e.target.value)} className="mt-1 min-h-[42px] w-full rounded-xl border border-primary/15 px-3 text-sm">
                <option value="Cash">Cash</option>
                <option value="UPI">UPI</option>
                <option value="Card">Card</option>
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setPayModalBill(null)} className="rounded-xl border border-primary/15 px-4 py-2 text-sm text-primary cursor-pointer">Cancel</button>
              <button type="submit" className="rounded-xl bg-primary px-5 py-2 text-sm font-medium text-white cursor-pointer">Save Payment</button>
            </div>
          </form>
        )}
      </Modal>

      <ReceiptModal
        bill={receiptBill}
        patient={receiptBill ? patientMap[receiptBill.patientId] : null}
        doctor={receiptBill ? doctorMap[receiptBill.doctorId] : null}
        onClose={() => setReceiptBill(null)}
      />
    </div>
  );
}
