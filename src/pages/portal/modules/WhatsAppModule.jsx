import { useMemo, useState } from 'react';
import { ExternalLink, MessageCircle } from 'lucide-react';
import { PORTAL_CLINIC, WHATSAPP_TEMPLATES } from '../../../data/portalDemoData.js';
import { buildPatientWhatsAppUrl, formatDate } from '../../../utils/portalUtils.js';

export default function WhatsAppModule({ appointments, patients, doctors }) {
  const [selectedAptId, setSelectedAptId] = useState(appointments[0]?.id || '');
  const [templateId, setTemplateId] = useState(WHATSAPP_TEMPLATES[0].id);

  const patientMap = useMemo(() => Object.fromEntries(patients.map((p) => [p.id, p])), [patients]);
  const doctorMap = useMemo(() => Object.fromEntries(doctors.map((d) => [d.id, d.name])), [doctors]);

  const activeApt = appointments.find((a) => a.id === selectedAptId) || appointments[0];
  const activePatient = activeApt ? patientMap[activeApt.patientId] : patients[0];
  const activeTemplate = WHATSAPP_TEMPLATES.find((t) => t.id === templateId) || WHATSAPP_TEMPLATES[0];

  const generatedMessage = activePatient
    ? activeTemplate.body({
        patientName: activePatient.name,
        date: activeApt ? formatDate(activeApt.date) : '—',
        time: activeApt?.time || '—',
        doctorName: activeApt ? doctorMap[activeApt.doctorId] || 'Doctor' : 'Doctor',
        treatment: activeApt?.treatment || 'dental visit',
      })
    : `Hello from ${PORTAL_CLINIC.name}`;

  const clinicWaUrl = buildPatientWhatsAppUrl(PORTAL_CLINIC.whatsappNumber, generatedMessage);
  const patientWaUrl = activePatient ? buildPatientWhatsAppUrl(activePatient.phone, generatedMessage) : null;

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="space-y-4 rounded-2xl border border-primary/10 bg-white p-5 shadow-xs lg:col-span-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-accent">Click-to-WhatsApp</p>
          <h3 className="mt-1 font-display text-lg font-semibold text-primary">Official Clinic Desk</h3>
          <p className="mt-1 text-xs text-text/65">
            Clinic WhatsApp Number: <strong className="text-primary">{PORTAL_CLINIC.whatsappDisplay}</strong> (Frontend click-to-WhatsApp only, not automated API).
          </p>
        </div>

        <div>
          <label className="text-xs font-semibold text-primary">Select Appointment Contact</label>
          <select
            value={activeApt?.id || ''}
            onChange={(e) => setSelectedAptId(e.target.value)}
            className="mt-1.5 min-h-[42px] w-full rounded-xl border border-primary/15 bg-background/50 px-3 text-sm focus:border-accent focus:outline-none"
          >
            {appointments.map((apt) => (
              <option key={apt.id} value={apt.id}>
                {patientMap[apt.patientId]?.name || 'Patient'} — {formatDate(apt.date)} ({apt.time})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-semibold text-primary">Message Template</label>
          <div className="mt-1.5 space-y-2">
            {WHATSAPP_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setTemplateId(tpl.id)}
                className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium cursor-pointer ${
                  templateId === tpl.id
                    ? 'border-accent bg-accent/12 text-primary'
                    : 'border-primary/10 bg-white text-text/75 hover:bg-background'
                }`}
              >
                <span>{tpl.label}</span>
                <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-primary/10 bg-white p-5 shadow-xs lg:col-span-7">
        <div>
          <h3 className="font-display text-lg font-semibold text-primary">Message Preview</h3>
          {activePatient && (
            <p className="mt-1 text-xs text-text/65">
              To: <strong className="text-primary">{activePatient.name}</strong> ({activePatient.phone})
            </p>
          )}
          <div className="mt-4 rounded-2xl border border-accent/30 bg-background p-4 text-sm leading-relaxed text-text/85">
            {generatedMessage}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {patientWaUrl && (
            <a
              href={patientWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-medium text-white hover:brightness-95"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Send to Patient (Demo Phone)
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          {clinicWaUrl && (
            <a
              href={clinicWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-primary/20 bg-white px-4 py-3 text-sm font-medium text-primary hover:bg-background"
            >
              Open Clinic WhatsApp ({PORTAL_CLINIC.whatsappDisplay})
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
