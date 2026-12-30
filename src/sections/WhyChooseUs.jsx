import { motion } from 'framer-motion';
import {
  Armchair,
  Clock,
  HeartHandshake,
  Shield,
  Tag,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

const ICON_MAP = {
  HeartHandshake,
  Tag,
  Armchair,
  Shield,
  Clock,
};

/* Section 03 – Why Choose Us */
function WhyChooseUs() {
  const { content } = useLanguage();
  const { whyChoose } = content;

  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-primary py-16 text-white sm:py-24 lg:py-28"
    >
      {/* Understated ambient glow */}
      <div
        className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-accent/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-white/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={whyChoose.eyebrow}
          heading={whyChoose.heading}
          description={whyChoose.description}
          tone="dark"
        />

        {/* Balanced 5-item grid: 3 columns top row, 2 wider columns bottom row on lg */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-6 lg:gap-6">
          {whyChoose.items.map((item, index) => {
            const Icon = ICON_MAP[item.icon] || Shield;
            const spanClass =
              index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: (index % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={[
                  'group flex min-w-0 flex-col rounded-3xl border border-white/12 bg-white/[0.06] p-5 backdrop-blur-xs transition-all duration-300 hover:border-accent/45 hover:bg-white/[0.1] sm:p-7',
                  spanClass,
                  index === 4 ? 'sm:col-span-2 lg:col-span-3' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/18 text-accent transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.015em] text-white">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-white/75 sm:text-[15px]">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
