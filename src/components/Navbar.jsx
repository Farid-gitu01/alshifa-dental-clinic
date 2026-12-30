import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, Menu, X } from 'lucide-react';
import Button from './Button.jsx';
import { CLINIC_INFO } from '../data/demoData.js';
import { useLanguage } from '../context/LanguageContext.jsx';

function BrandMark() {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-sm shadow-primary/20">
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

function LanguageSwitch({ language, setLanguage, label }) {
  return (
    <div
      className="inline-flex shrink-0 items-center rounded-full border border-primary/15 bg-white p-0.5 shadow-2xs"
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={[
          'rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer',
          language === 'en'
            ? 'bg-primary text-white'
            : 'text-text/70 hover:text-primary',
        ].join(' ')}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('hi')}
        aria-pressed={language === 'hi'}
        className={[
          'rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer',
          language === 'hi'
            ? 'bg-primary text-white'
            : 'text-text/70 hover:text-primary',
        ].join(' ')}
      >
        हिंदी
      </button>
    </div>
  );
}

function Navbar() {
  const { language, setLanguage, content } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = content.nav.links.map((link) => link.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [content.nav.links]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={[
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled
          ? 'border-b border-primary/10 bg-white/95 shadow-sm shadow-primary/5 backdrop-blur-md'
          : 'border-b border-transparent bg-background/85 backdrop-blur-sm',
      ].join(' ')}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-2 px-4 sm:h-20 sm:gap-3 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="flex min-w-0 items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 sm:gap-3"
          aria-label={`${CLINIC_INFO.name} — Home`}
        >
          <BrandMark />
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-display text-base font-semibold tracking-[-0.02em] text-primary sm:text-lg">
              {CLINIC_INFO.shortName}
            </span>
            <span className="truncate text-[10px] font-medium uppercase tracking-[0.12em] text-text/60 sm:text-[11px]">
              {CLINIC_INFO.subtitle}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {content.nav.links.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={[
                  'relative whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 xl:px-4',
                  isActive
                    ? 'bg-primary/8 text-primary'
                    : 'text-text/75 hover:bg-primary/5 hover:text-primary',
                ].join(' ')}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <LanguageSwitch
            language={language}
            setLanguage={setLanguage}
            label={content.languageToggleLabel}
          />
          <Button href="#appointment" size="sm" className="whitespace-nowrap">
            <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
            {content.nav.bookCta}
          </Button>
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <LanguageSwitch
            language={language}
            setLanguage={setLanguage}
            label={content.languageToggleLabel}
          />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-white text-primary transition-colors hover:bg-primary/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            aria-label={menuOpen ? content.nav.closeMenu : content.nav.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-primary/10 bg-white lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {content.nav.links.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleNavClick}
                    className={[
                      'rounded-xl px-4 py-3 text-[15px] font-medium transition-colors',
                      isActive
                        ? 'bg-primary/8 text-primary'
                        : 'text-text/80 hover:bg-background hover:text-primary',
                    ].join(' ')}
                  >
                    {link.label}
                  </a>
                );
              })}
              <div className="pt-2">
                <Button
                  href="#appointment"
                  onClick={handleNavClick}
                  className="w-full"
                >
                  <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {content.nav.bookCta}
                </Button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
