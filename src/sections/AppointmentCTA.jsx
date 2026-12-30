import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import Button from '../components/Button.jsx';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/demoData.js';
import { useLanguage } from '../context/LanguageContext.jsx';

const INITIAL_FORM = {
  name: '',
  phone: '',
  date: '',
  service: '',
};

/* Section 07 – Appointment CTA & Verified Google Maps Location */
function AppointmentCTA() {
  const { language, content } = useLanguage();
  const { appointment, services } = content;
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const defaultWhatsappUrl = buildWhatsAppUrl(
    CLINIC_INFO.whatsapp.defaultMessage[language]
  );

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
      nextErrors.name = appointment.validation.name;
    }
    const digits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim() || digits.length < 7) {
      nextErrors.phone = appointment.validation.phone;
    }
    if (!formData.date) {
      nextErrors.date = appointment.validation.date;
    }
    if (!formData.service) {
      nextErrors.service = appointment.validation.service;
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

    const selectedService = services.items.find(
      (option) => option.id === formData.service
    );
    const serviceLabel = selectedService ? selectedService.title : formData.service;

    const message =
      language === 'hi'
        ? `नमस्ते ${CLINIC_INFO.name}, मैं अपॉइंटमेंट का अनुरोध करना चाहता/चाहती हूँ।\nनाम: ${formData.name.trim()}\nफ़ोन: ${formData.phone.trim()}\nपसंदीदा तारीख: ${formData.date}\nउपचार: ${serviceLabel}`
        : `Hello ${CLINIC_INFO.name}, I would like to request an appointment.\nName: ${formData.name.trim()}\nPhone: ${formData.phone.trim()}\nPreferred Date: ${formData.date}\nTreatment: ${serviceLabel}`;

    const requestWhatsappUrl = buildWhatsAppUrl(message);

    setSubmittedData({
      ...formData,
      serviceLabel,
      whatsappUrl: requestWhatsappUrl,
    });
    setErrors({});

    if (requestWhatsappUrl) {
      window.open(requestWhatsappUrl, '_blank', 'noopener,noreferrer');
    }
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
          {/* Left Verified Contact, Hours & WhatsApp Column */}
          <div className="relative flex min-w-0 flex-col justify-between bg-primary p-5 text-white sm:p-10 lg:col-span-5 lg:p-12">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-accent/15 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                {appointment.eyebrow}
              </span>

              <h2 className="mt-4 font-display text-[clamp(1.65rem,3.6vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-white">
                {appointment.heading}
              </h2>

              <p className="mt-4 text-[15px] leading-relaxed text-white/80">
                {appointment.description}
              </p>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-accent/30 bg-accent/12 p-4 text-sm text-white/90">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <p className="leading-relaxed">{appointment.notice}</p>
              </div>

              <div className="mt-6 space-y-2 rounded-2xl border border-white/12 bg-white/6 p-4 text-sm">
                <div className="flex items-center gap-2 font-semibold text-accent">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {appointment.hoursHeading}
                </div>
                <p className="font-medium text-white">
                  {CLINIC_INFO.hours.days[language]}
                </p>
                <p className="text-xs text-white/80">
                  {appointment.morningLabel}: {CLINIC_INFO.hours.morning}
                </p>
                <p className="text-xs text-white/80">
                  {appointment.eveningLabel}: {CLINIC_INFO.hours.evening}
                </p>
                <p className="text-xs text-white/65">
                  {CLINIC_INFO.hours.sunday[language]}
                </p>
              </div>
            </div>

            <div className="relative mt-8 space-y-4 border-t border-white/15 pt-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-white/60">
                  {appointment.callHeading}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white">
                  <a
                    href={CLINIC_INFO.phones.primaryHref}
                    className="inline-flex items-center gap-2 font-medium transition-colors hover:text-accent"
                  >
                    <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                    {CLINIC_INFO.phones.primary}
                  </a>
                  <a
                    href={CLINIC_INFO.phones.secondaryHref}
                    className="inline-flex items-center gap-2 font-medium transition-colors hover:text-accent"
                  >
                    <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                    {CLINIC_INFO.phones.secondary}
                  </a>
                </div>
              </div>

              {defaultWhatsappUrl && (
                <div>
                  <Button
                    href={defaultWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="accent"
                    className="w-full sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {appointment.whatsappButton}
                  </Button>
                  <p className="mt-2 text-xs text-white/65">
                    {appointment.whatsappHelper}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Appointment Request Form Column */}
          <div className="min-w-0 p-5 sm:p-10 lg:col-span-7 lg:p-12">
            {submittedData ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex h-full flex-col justify-center rounded-2xl border border-accent/30 bg-background p-6 text-center sm:p-9"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/20 text-primary">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold text-primary">
                  {appointment.successTitle}
                </h3>

                <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-text/75">
                  {appointment.successMessage}
                </p>

                <dl className="mx-auto mt-6 grid w-full max-w-md grid-cols-1 gap-3 rounded-2xl border border-primary/10 bg-white p-4 text-left text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-text/55">{appointment.summaryLabels.name}</dt>
                    <dd className="font-medium text-primary">{submittedData.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-text/55">{appointment.summaryLabels.phone}</dt>
                    <dd className="font-medium text-primary">{submittedData.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-text/55">{appointment.summaryLabels.date}</dt>
                    <dd className="font-medium text-primary">{submittedData.date}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-text/55">{appointment.summaryLabels.service}</dt>
                    <dd className="font-medium text-primary">{submittedData.serviceLabel}</dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  {submittedData.whatsappUrl && (
                    <Button
                      href={submittedData.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="accent"
                      className="w-full sm:w-auto"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {appointment.sendAgainLabel}
                    </Button>
                  )}
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={handleReset}
                    className="w-full sm:w-auto"
                  >
                    <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {appointment.resetLabel}
                  </Button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-primary/10 pb-4">
                  <h3 className="font-display text-xl font-semibold text-primary">
                    {appointment.formHeading}
                  </h3>
                  <span className="rounded-full bg-accent/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-primary">
                    {appointment.formBadge}
                  </span>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-sm font-medium text-primary"
                    >
                      {appointment.fields.name.label}
                    </label>
                    <input
                      id="patient-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={appointment.fields.name.placeholder}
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
                      {appointment.fields.phone.label}
                    </label>
                    <input
                      id="patient-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={appointment.fields.phone.placeholder}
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
                      {appointment.fields.date.label}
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
                      {appointment.fields.service.label}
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
                        {appointment.fields.service.placeholder}
                      </option>
                      {services.items.map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.title}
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
                    <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {appointment.submitLabel}
                  </Button>
                </div>

                <p className="text-center text-xs text-text/55">
                  {appointment.formFootNote}
                </p>
              </form>
            )}
          </div>
        </motion.div>

        {/* Verified Google Maps Location Card (Preserves Mobile Edge-to-Edge Sizing) */}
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
                  {appointment.map.heading}
                </h3>
                <p className="mt-0.5 text-sm leading-relaxed text-text/80">
                  {CLINIC_INFO.address.full}
                </p>
              </div>
            </div>

            <Button
              href={CLINIC_INFO.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="sm"
              className="w-full shrink-0 whitespace-nowrap sm:w-auto sm:self-center"
            >
              {appointment.map.directionsLabel}
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Button>
          </div>

          <div className="relative w-full overflow-hidden border-t border-primary/10 bg-white sm:mt-5 sm:rounded-2xl sm:border">
            <div className="relative h-[300px] w-full sm:h-[340px] lg:h-[360px]">
              <iframe
                title={appointment.map.iframeTitle}
                src={CLINIC_INFO.maps.embedUrl}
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
