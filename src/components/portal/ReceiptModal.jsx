import { Printer } from 'lucide-react';
import Modal from './Modal.jsx';
import { PORTAL_CLINIC } from '../../data/portalDemoData.js';
import { formatCurrency, formatDate } from '../../utils/portalUtils.js';

export default function ReceiptModal({ bill, patient, doctor, onClose }) {
  if (!bill) return null;
  const balance = Math.max(0, (Number(bill.totalAmount) || 0) - (Number(bill.paidAmount) || 0));

  return (
    <Modal open={Boolean(bill)} onClose={onClose} title="Printable Receipt" subtitle={bill.invoiceNo} maxWidth="max-w-lg">
      <div id="printable-receipt" className="space-y-4 rounded-2xl border border-primary/15 bg-white p-5">
        <div className="border-b border-primary/15 pb-4 text-center">
          <h4 className="font-display text-xl font-semibold text-primary">{PORTAL_CLINIC.name}</h4>
          <p className="mt-1 text-xs leading-relaxed text-text/70">{PORTAL_CLINIC.address}</p>
          <p className="mt-1 text-xs font-medium text-primary/80">
            Ph: {PORTAL_CLINIC.primaryPhone} / {PORTAL_CLINIC.secondaryPhone}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div>
            <p className="text-text/55">Invoice No.</p>
            <p className="font-semibold text-primary">{bill.invoiceNo}</p>
          </div>
          <div className="text-right">
            <p className="text-text/55">Date</p>
            <p className="font-semibold text-primary">{formatDate(bill.date)}</p>
          </div>
          <div>
            <p className="text-text/55">Patient</p>
            <p className="font-semibold text-text">{patient?.name || 'Unknown Patient'}</p>
          </div>
          <div className="text-right">
            <p className="text-text/55">Doctor</p>
            <p className="font-semibold text-text">{doctor?.name || 'Assigned Doctor'}</p>
          </div>
        </div>

        <div className="border-y border-primary/10 py-3 text-sm">
          <div className="flex items-start justify-between gap-4">
            <span className="text-text/80">{bill.description}</span>
            <span className="shrink-0 font-semibold text-primary">{formatCurrency(bill.totalAmount)}</span>
          </div>
        </div>

        <div className="space-y-1.5 text-sm">
          <div className="flex justify-between">
            <span className="text-text/70">Total Amount</span>
            <span className="font-semibold text-primary">{formatCurrency(bill.totalAmount)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text/70">Paid ({bill.method || 'Cash'})</span>
            <span className="font-semibold text-emerald-700">{formatCurrency(bill.paidAmount)}</span>
          </div>
          <div className="flex justify-between border-t border-primary/10 pt-2">
            <span className="font-semibold text-primary">Balance Due</span>
            <span className="font-semibold text-amber-700">{formatCurrency(balance)}</span>
          </div>
        </div>

        <p className="rounded-xl bg-background px-3 py-2 text-center text-[11px] text-text/60">
          DEMO RECEIPT — Sample frontend record only, not a real financial invoice.
        </p>
      </div>

      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onClose}
          className="rounded-xl border border-primary/15 px-4 py-2.5 text-sm font-medium text-primary hover:bg-background cursor-pointer"
        >
          Close
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary/90 cursor-pointer"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          Print Receipt
        </button>
      </div>
    </Modal>
  );
}
