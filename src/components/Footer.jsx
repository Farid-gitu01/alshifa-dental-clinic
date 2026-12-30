import { useState } from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO, FOOTER_CONTENT, SITE_META } from '../data/demoData.js';

function InstagramIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function LinkedinIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const SOCIAL_ICON_MAP = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  Linkedin: LinkedinIcon,
  Mail,
};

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

/* Section 08 – Footer (All details are temporary placeholders from demoData.js) */
function Footer() {
  const [socialNotice, setSocialNotice] = useState('');

  const handlePlaceholderSocial = (label) => {
    setSocialNotice(`${label} — link will be connected with verified clinic profile.`);
  };

  return (
    <footer id="footer" className="bg-primary text-white">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 sm:pb-12 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid gap-10 md:grid-cols-2 md:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Clinic Brand & Temporary Description */}
          <div className="min-w-0 md:col-span-2 lg:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <FooterBrandMark />
              <div className="flex flex-col leading-tight">
                <span className="font-display text-lg font-semibold tracking-[-0.02em] text-white">
                  {SITE_META.clinicName}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-accent">
                  Demo Preview
                </span>
              </div>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              {FOOTER_CONTENT.description}
            </p>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white/60">
                {FOOTER_CONTENT.socialHeading}
              </p>
              <div className="mt-3 flex items-center gap-2.5">
                {FOOTER_CONTENT.socials.map((item) => {
                  const Icon = SOCIAL_ICON_MAP[item.icon] || Mail;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handlePlaceholderSocial(item.label)}
                      aria-label={item.label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/85 transition-colors hover:border-accent/60 hover:bg-accent/15 hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
              {socialNotice && (
                <p className="mt-2.5 text-xs text-accent" role="status">
                  {socialNotice}
                </p>
              )}
            </div>
          </div>

          {/* Navigation Links to All 8 Sections */}
          <div className="min-w-0 lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-accent">
              {FOOTER_CONTENT.sectionLinksHeading}
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {FOOTER_CONTENT.sectionLinks.map((link) => (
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

          {/* Placeholder Contact Details & Address */}
          <div className="min-w-0 lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-accent">
              {FOOTER_CONTENT.contactHeading}
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span className="min-w-0 break-words">{CONTACT_INFO.addressPlaceholder}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span className="min-w-0 break-words">{CONTACT_INFO.phonePlaceholder}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span className="min-w-0 break-all">{CONTACT_INFO.emailPlaceholder}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span className="min-w-0 break-words">{CONTACT_INFO.hoursPlaceholder}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>{FOOTER_CONTENT.copyright}</p>
          <p className="text-white/55">Temporary demo data stored in src/data/demoData.js</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
