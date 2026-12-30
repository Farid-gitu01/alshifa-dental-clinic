import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  Info,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import Button from '../components/Button.jsx';
import {
  APPOINTMENT_CONTENT,
  CONTACT_INFO,
  LOCATION_CONFIG,
  getWhatsAppUrl,
} from '../data/demoData.js';

const INITIAL_FORM = {
  name: '',
  phone: '',
  date: '',
  service: '',
};

/* Section 07 – Appointment CTA (Demo Form Only — No Backend Connection) */
function AppointmentCTA() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const [whatsappNotice, setWhatsappNotice] = useState(false);
  const whatsappUrl = getWhatsAppUrl();

  const minDate = useMemo(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter a valid patient name.';
    }
    const digits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim() || digits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number (at least 7 digits).';
    }
    if (!formData.date) {
      nextErrors.date = 'Please select a preferred date.';
    }
    if (!formData.service) {
      nextErrors.service = 'Please choose a preferred service.';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const selectedService = APPOINTMENT_CONTENT.serviceOptions.find(
      (option) => option.value === formData.service
    );

    setSubmittedData({
      ...formData,
      serviceLabel: selectedService ? selectedService.label : formData.service,
    });
    setErrors({});
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmittedData(null);
  };

  const inputBaseClass =
    'mt-1.5 min-h-[46px] w-full min-w-0 max-w-full rounded-xl border bg-background/50 px-4 py-3 text-sm text-text placeholder:text-text/45 transition-colors focus:bg-white focus:outline-none focus:ring-2';

  return (
    <section id="appointment" className="bg-white py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-[2rem] border border-primary/12 bg-white shadow-2xl shadow-primary/8 lg:grid lg:grid-cols-12"
        >
          {/* Left Information & WhatsApp Placeholder Column */}
          <div className="relative flex min-w-0 flex-col justify-between bg-primary p-5 text-white sm:p-10 lg:col-span-5 lg:p-12">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-accent/15 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                {APPOINTMENT_CONTENT.eyebrow}
              </span>

              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.15] tracking-[-0.025em] text-white sm:text-4xl">
                {APPOINTMENT_CONTENT.heading}
              </h2>

              <p className="mt-4 text-[15px] leading-relaxed text-white/80">
                {APPOINTMENT_CONTENT.description}
              </p>

              <div className="mt-7 flex items-start gap-3 rounded-2xl border border-accent/30 bg-accent/12 p-4 text-sm text-white/90">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <p className="leading-relaxed">{APPOINTMENT_CONTENT.demoNotice}</p>
              </div>
            </div>

            <div className="relative mt-9 space-y-4 border-t border-white/15 pt-7">
              <div className="flex items-center gap-3 text-sm text-white/80">
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{CONTACT_INFO.phonePlaceholder}</span>
              </div>

              <div>
                {whatsappUrl ? (
                  <Button
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="accent"
                    className="w-full sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {APPOINTMENT_CONTENT.whatsapp.label}
                  </Button>
                ) : (
                  <Button
                    type="button"
                    variant="accent"
                    onClick={() => setWhatsappNotice((prev) => !prev)}
                    className="w-full sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {APPOINTMENT_CONTENT.whatsapp.label}
                  </Button>
                )}
                <p className="mt-2 text-xs text-white/65">
                  {APPOINTMENT_CONTENT.whatsapp.note}
                </p>
                {!whatsappUrl && whatsappNotice && (
                  <p
                    className="mt-2.5 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs leading-relaxed text-white/90"
                    role="status"
                  >
                    {APPOINTMENT_CONTENT.whatsapp.clickNotice}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right Demo Appointment Form Column */}
          <div className="min-w-0 p-5 sm:p-10 lg:col-span-7 lg:p-12">
            {submittedData ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex h-full flex-col justify-center rounded-2xl border border-accent/30 bg-background p-7 text-center sm:p-9"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/20 text-primary">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold text-primary">
                  {APPOINTMENT_CONTENT.successTitle}
                </h3>

                <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-text/75">
                  {APPOINTMENT_CONTENT.successMessage}
                </p>

                <dl className="mx-auto mt-6 grid w-full max-w-md grid-cols-1 gap-2 rounded-2xl border border-primary/10 bg-white p-4 text-left text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-text/55">Patient Name</dt>
                    <dd className="font-medium text-primary">{submittedData.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-text/55">Phone Number</dt>
                    <dd className="font-medium text-primary">{submittedData.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-text/55">Preferred Date</dt>
                    <dd className="font-medium text-primary">{submittedData.date}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-text/55">Preferred Service</dt>
                    <dd className="font-medium text-primary">{submittedData.serviceLabel}</dd>
                  </div>
                </dl>

                <div className="mt-7">
                  <Button type="button" variant="secondary" onClick={handleReset}>
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Test Another Request
                  </Button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-primary/10 pb-4">
                  <h3 className="font-display text-xl font-semibold text-primary">
                    Demo Appointment Form
                  </h3>
                  <span className="rounded-full bg-accent/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-primary">
                    No Real Booking
                  </span>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-sm font-medium text-primary"
                    >
                      {APPOINTMENT_CONTENT.fields.name.label}
                    </label>
                    <input
                      id="patient-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={APPOINTMENT_CONTENT.fields.name.placeholder}
                      aria-invalid={Boolean(errors.name)}
                      className={[
                        inputBaseClass,
                        errors.name
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                          : 'border-primary/15 focus:border-accent focus:ring-accent/25',
                      ].join(' ')}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-600" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-sm font-medium text-primary"
                    >
                      {APPOINTMENT_CONTENT.fields.phone.label}
                    </label>
                    <input
                      id="patient-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={APPOINTMENT_CONTENT.fields.phone.placeholder}
                      aria-invalid={Boolean(errors.phone)}
                      className={[
                        inputBaseClass,
                        errors.phone
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                          : 'border-primary/15 focus:border-accent focus:ring-accent/25',
                      ].join(' ')}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-600" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="preferred-date"
                      className="block text-sm font-medium text-primary"
                    >
                      {APPOINTMENT_CONTENT.fields.date.label}
                    </label>
                    <input
                      id="preferred-date"
                      name="date"
                      type="date"
                      min={minDate}
                      value={formData.date}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.date)}
                      className={[
                        inputBaseClass,
                        errors.date
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                          : 'border-primary/15 focus:border-accent focus:ring-accent/25',
                      ].join(' ')}
                    />
                    {errors.date && (
                      <p className="mt-1.5 text-xs text-red-600" role="alert">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="preferred-service"
                      className="block text-sm font-medium text-primary"
                    >
                      {APPOINTMENT_CONTENT.fields.service.label}
                    </label>
                    <select
                      id="preferred-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.service)}
                      className={[
                        inputBaseClass,
                        errors.service
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                          : 'border-primary/15 focus:border-accent focus:ring-accent/25',
                      ].join(' ')}
                    >
                      <option value="">
                        {APPOINTMENT_CONTENT.fields.service.placeholder}
                      </option>
                      {APPOINTMENT_CONTENT.serviceOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs text-red-600" role="alert">
                        {errors.service}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-2">
                  <Button type="submit" size="lg" className="w-full">
                    <CalendarDays className="h-4 w-4" aria-hidden="true" />
                    {APPOINTMENT_CONTENT.submitLabel}
                  </Button>
                </div>

                <p className="text-center text-xs text-text/55">
                  Demo preview: submitting validates your entries locally and does not book a real appointment.
                </p>
              </form>
            )}
          </div>
        </motion.div>

        {/* Google Maps Demo Location Preview */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 overflow-hidden rounded-[1.5rem] border border-primary/12 bg-background/60 shadow-lg shadow-primary/6 sm:rounded-[2rem] sm:p-8"
        >
          <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-0">
            <div className="flex min-w-0 items-start gap-3 sm:gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:h-11 sm:w-11 sm:rounded-2xl">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-base font-semibold text-primary sm:text-lg">
                  {LOCATION_CONFIG.heading}
                </h3>
                <p className="text-sm font-medium text-text/80">
                  {LOCATION_CONFIG.name}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-text/60">
                  {LOCATION_CONFIG.demoNotice}
                </p>
              </div>
            </div>

            <Button
              href={LOCATION_CONFIG.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="sm"
              className="w-full shrink-0 whitespace-nowrap sm:w-auto sm:self-center"
            >
              {LOCATION_CONFIG.directionsLabel}
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Button>
          </div>

          <div className="relative w-full overflow-hidden border-t border-primary/10 bg-white sm:mt-5 sm:rounded-2xl sm:border">
            <div className="relative h-[300px] w-full sm:h-[340px] lg:h-[360px]">
              <iframe
                title={`Google Maps preview showing ${LOCATION_CONFIG.name}`}
                src={LOCATION_CONFIG.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default AppointmentCTA;
