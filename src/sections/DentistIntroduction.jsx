import { motion } from 'framer-motion';
import { Award, CalendarDays, Clock } from 'lucide-react';
import Button from '../components/Button.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

const META_ICONS = [Award, Clock];

/* Section 04 – Dentist Introduction (Verified Name, Qualification & Experience) */
function DentistIntroduction() {
  const { content } = useLanguage();
  const { dentist } = content;

  return (
    <section id="about" className="bg-background py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-md min-w-0 lg:col-span-5 lg:max-w-none"
          >
            <div className="relative pb-3 pr-3 sm:pb-4 sm:pr-4">
              <div
                className="pointer-events-none absolute bottom-0 left-3 right-0 top-3 rounded-[1.75rem] border border-accent/35 bg-accent/10 sm:left-4 sm:top-4 sm:rounded-[2rem]"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white bg-white p-1.5 shadow-xl shadow-primary/10 sm:rounded-[2rem] sm:p-2">
                <div className="relative overflow-hidden rounded-[1.35rem] bg-primary/5 sm:rounded-[1.5rem]">
                  <img
                    src={dentist.image}
                    alt={dentist.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover object-top"
                  />
                  <span className="absolute bottom-2.5 left-2.5 right-2.5 rounded-xl bg-primary/80 px-3 py-1.5 text-center text-[10px] font-medium text-white backdrop-blur-md sm:bottom-3 sm:left-3 sm:right-3 sm:px-3.5 sm:py-2 sm:text-[11px]">
                    {dentist.imageCaption}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Details Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {dentist.eyebrow}
            </span>

            <h2 className="mt-4 font-display text-[clamp(1.65rem,3.6vw,2.45rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-primary">
              {dentist.name}
            </h2>

            <p className="mt-1.5 text-base font-medium text-accent">
              {dentist.role}
            </p>

            {/* Verified Credentials Only */}
            <div className="mt-7 grid max-w-md gap-3.5 sm:grid-cols-2">
              {dentist.highlights.map((item, idx) => {
                const Icon = META_ICONS[idx] || Award;
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-primary/10 bg-white p-4 shadow-xs"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-primary/65">
                      <Icon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      {item.label}
                    </div>
                    <p className="mt-2 font-display text-base font-semibold text-primary">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 space-y-4 text-[15px] leading-relaxed text-text/78 sm:text-base">
              {dentist.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Button href="#appointment" size="md" className="w-full sm:w-auto">
                <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
                {dentist.ctaLabel}
              </Button>
              <span className="text-xs text-text/55">{dentist.note}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default DentistIntroduction;
