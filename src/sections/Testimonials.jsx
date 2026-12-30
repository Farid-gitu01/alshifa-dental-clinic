import { motion } from 'framer-motion';
import { ExternalLink, MapPin, ShieldCheck } from 'lucide-react';
import Button from '../components/Button.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { CLINIC_INFO } from '../data/demoData.js';
import { useLanguage } from '../context/LanguageContext.jsx';

/* Section 05 – Patient Testimonials (No Fake Reviews — Verified Google Profile Link) */
function Testimonials() {
  const { content } = useLanguage();
  const { testimonials } = content;

  return (
    <section id="testimonials" className="bg-white py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={testimonials.eyebrow}
          heading={testimonials.heading}
          description={testimonials.description}
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-12 grid max-w-5xl gap-6 rounded-[2rem] border border-primary/12 bg-background/60 p-6 shadow-lg shadow-primary/6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10"
        >
          <div className="min-w-0 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/12 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-primary/75">
              <ShieldCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              {testimonials.badgeLabel}
            </span>

            <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-primary">
              {testimonials.cardTitle}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-text/75 sm:text-[15px]">
              {testimonials.cardDescription}
            </p>

            <div className="mt-6">
              <Button
                href={CLINIC_INFO.maps.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                {testimonials.ctaLabel}
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="grid gap-4 lg:col-span-5">
            {testimonials.highlights.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-primary/10 bg-white p-5 shadow-xs"
              >
                <h4 className="font-display text-base font-semibold text-primary">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-text/70">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Testimonials;
