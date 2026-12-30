import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Expand, X } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

/* Section 06 – Clinic Gallery Preview (Temporary Illustrative Visuals) */
function ClinicGallery() {
  const { content } = useLanguage();
  const { gallery } = content;
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    if (!selectedItem) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <section id="gallery" className="bg-background py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={gallery.eyebrow}
          heading={gallery.heading}
          description={gallery.description}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12">
          {gallery.items.map((item, index) => {
            let layoutClasses = 'lg:col-span-6 aspect-[4/3]';
            if (index === 0) layoutClasses = 'sm:col-span-2 lg:col-span-7 lg:row-span-2 aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[420px]';
            if (index === 1 || index === 2) layoutClasses = 'lg:col-span-5 aspect-[4/3]';

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setSelectedItem(item)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: (index % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={[
                  'group relative min-w-0 overflow-hidden rounded-3xl border border-white bg-primary/5 text-left shadow-md shadow-primary/6 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 cursor-pointer',
                  layoutClasses,
                ].join(' ')}
                aria-label={item.title}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/15 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-primary opacity-0 shadow-sm backdrop-blur-sm transition-all duration-200 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>

                <span className="absolute left-3 top-3 rounded-full bg-primary/65 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.06em] text-white/95 backdrop-blur-md sm:left-4 sm:top-4 sm:px-3 sm:py-1 sm:text-[10px]">
                  {gallery.demoTag}
                </span>

                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-accent sm:text-[11px]">
                    {item.category}
                  </p>
                  <h3 className="mt-0.5 font-display text-base font-semibold text-white sm:mt-1 sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 hidden line-clamp-2 text-xs text-white/80 sm:block sm:text-sm">
                    {item.caption}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightweight Lightbox Preview */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-text/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label={gallery.closeLabel}
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-primary shadow-md backdrop-blur-sm transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="aspect-[16/10] w-full bg-primary/5">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.alt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">
                    {selectedItem.category} · {gallery.demoTag}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-primary">
                    {selectedItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-text/75">{selectedItem.caption}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default ClinicGallery;
