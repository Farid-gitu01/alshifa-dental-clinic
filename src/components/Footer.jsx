import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/demoData.js';
import { useLanguage } from '../context/LanguageContext.jsx';

function FooterBrandMark() {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/20">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M7.5 4.25C5.15 4.25 3.5 6.08 3.5 8.6C3.5 11.42 4.72 13.78 5.65 16.05C6.24 17.5 6.77 19.75 8.15 19.75C9.42 19.75 9.63 16.65 12 16.65C14.37 16.65 14.58 19.75 15.85 19.75C17.23 19.75 17.76 17.5 18.35 16.05C19.28 13.78 20.5 11.42 20.5 8.6C20.5 6.08 18.85 4.25 16.5 4.25C14.82 4.25 13.68 5.08 12 5.08C10.32 5.08 9.18 4.25 7.5 4.25Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.6 8.35C15.15 7.42 14.32 6.85 13.35 6.85"
          stroke="#25B8A6"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

/* Section 08 – Footer (Verified details from src/data/demoData.js) */
function Footer() {
  const { language, content } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(CLINIC_INFO.whatsapp.defaultMessage[language]);

  return (
    <footer id="footer" className="bg-primary text-white">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 sm:pb-12 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid gap-10 md:grid-cols-2 md:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Clinic Brand & Description */}
          <div className="min-w-0 md:col-span-2 lg:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <FooterBrandMark />
              <div className="flex flex-col leading-tight">
                <span className="font-display text-lg font-semibold tracking-[-0.02em] text-white">
                  {CLINIC_INFO.name}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-accent">
                  Gaibi Nagar, Bhiwandi
                </span>
              </div>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              {content.footer.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-accent hover:text-text"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {content.footer.whatsappLabel}
                </a>
              )}
              <a
                href={CLINIC_INFO.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-4 py-2 text-xs font-medium text-white/90 transition-colors hover:bg-white/15 hover:text-white"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                {content.footer.directionsLabel}
                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Links to All 8 Sections */}
          <div className="min-w-0 lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-accent">
              {content.footer.sectionLinksHeading}
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {content.footer.sectionLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Details, Address & Opening Hours */}
          <div className="min-w-0 lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-accent">
              {content.footer.contactHeading}
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a
                  href={CLINIC_INFO.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 break-words leading-relaxed transition-colors hover:text-white"
                >
                  {CLINIC_INFO.address.full}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <a
                    href={CLINIC_INFO.phones.primaryHref}
                    className="transition-colors hover:text-white"
                  >
                    {CLINIC_INFO.phones.primary}
                  </a>
                  <span className="text-white/35" aria-hidden="true">•</span>
                  <a
                    href={CLINIC_INFO.phones.secondaryHref}
                    className="transition-colors hover:text-white"
                  >
                    {CLINIC_INFO.phones.secondary}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div className="min-w-0 space-y-1">
                  <p className="font-medium text-white">
                    {CLINIC_INFO.hours.days[language]}
                  </p>
                  <p className="text-xs text-white/75">
                    {content.footer.morningLabel}: {CLINIC_INFO.hours.morning}
                  </p>
                  <p className="text-xs text-white/75">
                    {content.footer.eveningLabel}: {CLINIC_INFO.hours.evening}
                  </p>
                  <p className="text-xs text-white/60">
                    {CLINIC_INFO.hours.sunday[language]}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>{content.footer.copyright}</p>
          <p className="text-white/55">{content.footer.mediaNote}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
