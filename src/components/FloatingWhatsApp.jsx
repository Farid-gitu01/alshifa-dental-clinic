import { WHATSAPP_CONFIG, getWhatsAppUrl } from '../data/demoData.js';

function WhatsAppIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.51 2 2 6.49 2 12c0 1.76.46 3.48 1.34 5L2 22l5.15-1.35A10.02 10.02 0 0 0 12.04 22C17.56 22 22 17.51 22 12S17.56 2 12.04 2Zm5.84 14.12c-.25.7-1.45 1.34-1.99 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.62-2.97-1.28-4.91-4.28-5.06-4.48-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.25.6.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.36 1.45.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.73.81 2.02.96.3.15.49.22.56.34.08.13.08.73-.17 1.43Z" />
    </svg>
  );
}

/* Floating WhatsApp Contact Button — reads config from src/data/demoData.js */
function FloatingWhatsApp() {
  const whatsappUrl = getWhatsAppUrl();
  const isEnabled = Boolean(whatsappUrl);

  const buttonClasses =
    'flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-all duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 sm:h-14 sm:w-14';

  return (
    <div className="group fixed bottom-4 right-4 z-40 flex items-center gap-3 sm:bottom-6 sm:right-6">
      {/* Desktop Tooltip */}
      <span
        className="pointer-events-none hidden translate-x-1 whitespace-nowrap rounded-lg bg-text px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100 sm:inline-flex sm:flex-col sm:items-end"
        aria-hidden="true"
      >
        <span>{WHATSAPP_CONFIG.tooltipText}</span>
        {!isEnabled && (
          <span className="text-[10px] font-normal text-white/75">
            Demo — number not set
          </span>
        )}
      </span>

      {isEnabled ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className={`${buttonClasses} hover:scale-105 active:scale-95`}
        >
          <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
        </a>
      ) : (
        <button
          type="button"
          disabled
          aria-disabled="true"
          aria-label={WHATSAPP_CONFIG.unavailableLabel}
          title={WHATSAPP_CONFIG.unavailableNotice}
          className={`${buttonClasses} cursor-not-allowed opacity-90`}
        >
          <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
        </button>
      )}
    </div>
  );
}

export default FloatingWhatsApp;
