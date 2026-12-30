import { useState } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { TESTIMONIALS_CONTENT } from '../data/demoData.js';

/* Section 05 – Patient Testimonials (Clearly Labeled Fictional Demo Entries) */
function Testimonials() {
  const [swiperInstance, setSwiperInstance] = useState(null);

  return (
    <section id="testimonials" className="bg-white py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={TESTIMONIALS_CONTENT.eyebrow}
            heading={TESTIMONIALS_CONTENT.heading}
            description={TESTIMONIALS_CONTENT.description}
            align="left"
          />

          <div className="flex items-center gap-2.5 self-start md:self-end">
            <button
              type="button"
              onClick={() => swiperInstance?.slidePrev()}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/15 bg-background text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => swiperInstance?.slideNext()}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/15 bg-background text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 min-w-0 sm:mt-12"
        >
          <Swiper
            modules={[Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            pagination={{ clickable: true }}
            onSwiper={setSwiperInstance}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="testimonials-swiper pb-2"
          >
            {TESTIMONIALS_CONTENT.items.map((item) => (
              <SwiperSlide key={item.id} className="flex !h-auto">
                <article className="flex h-full min-h-[240px] w-full min-w-0 flex-col justify-between rounded-3xl border border-primary/10 bg-background/60 p-5 transition-all duration-300 hover:border-accent/40 hover:bg-white hover:shadow-lg hover:shadow-primary/6 sm:min-h-[270px] sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-primary">
                        <Quote className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-primary/10 bg-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.05em] text-primary/70 sm:px-3">
                        {TESTIMONIALS_CONTENT.badgeLabel}
                      </span>
                    </div>

                    <blockquote className="mt-5 text-[15px] leading-relaxed text-text/80">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  <footer className="mt-6 flex items-center gap-3 border-t border-primary/10 pt-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">
                      {item.name.replace(/[^A-Za-z]/g, '').slice(0, 1) || 'P'}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold text-primary">
                        {item.name}
                      </p>
                      <p className="truncate text-xs text-text/60">{item.service}</p>
                    </div>
                  </footer>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}

export default Testimonials;
