import { motion } from 'framer-motion';
import {
  AlignCenter,
  ArrowUpRight,
  Droplets,
  Layers,
  ShieldCheck,
  Smile,
  Sparkles,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { SERVICES_CONTENT } from '../data/demoData.js';

const ICON_MAP = {
  Sparkles,
  Layers,
  ShieldCheck,
  AlignCenter,
  Droplets,
  Smile,
};

/* Section 02 – Featured Services */
function FeaturedServices() {
  return (
    <section id="services" className="bg-white py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={SERVICES_CONTENT.eyebrow}
          heading={SERVICES_CONTENT.heading}
          description={SERVICES_CONTENT.description}
        />

        <p className="mt-4 text-center text-xs font-medium text-text/55">
          {SERVICES_CONTENT.demoNote}
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
          {SERVICES_CONTENT.items.map((service, index) => {
            const Icon = ICON_MAP[service.icon] || Sparkles;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: (index % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-primary/10 bg-background/45 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-white hover:shadow-xl hover:shadow-primary/8"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-primary/5">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/8 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <a
                      href="#appointment"
                      aria-label={`Request demo inquiry for ${service.title}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/10 text-primary/60 transition-all duration-200 hover:border-accent hover:bg-accent/10 hover:text-primary"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.015em] text-primary">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-text/75">
                    {service.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeaturedServices;
