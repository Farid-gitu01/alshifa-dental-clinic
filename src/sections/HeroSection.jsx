import { useState } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import Button from '../components/Button.jsx';
import { CLINIC_INFO } from '../data/demoData.js';
import { useLanguage } from '../context/LanguageContext.jsx';

/* Section 01 – Hero */
function HeroSection() {
  const { content } = useLanguage();
  const [swiperInstance, setSwiperInstance] = useState(null);
  const { hero } = content;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-background pb-14 pt-8 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      {/* Subtle ambient background tint */}
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-32 h-[420px] w-[420px] rounded-full bg-primary/6 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-5"
          >
            <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-accent/35 bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-primary shadow-xs sm:px-4 sm:py-1.5 sm:text-xs">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent sm:h-2 sm:w-2" aria-hidden="true" />
              {hero.eyebrow}
            </span>

            <p className="mt-5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-primary/70 sm:text-sm">
              {CLINIC_INFO.name}
            </p>

            <h1 className="mt-2 font-display text-[clamp(1.95rem,5.2vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-primary">
              {hero.headlineStart}{' '}
              <span className="text-accent">{hero.headlineHighlight}</span>
              {hero.headlineEnd ? ` ${hero.headlineEnd}` : ''}
            </h1>

            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-text/75 sm:mt-5 sm:text-[17px]">
              {hero.description}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <Button href={hero.primaryCta.href} size="lg" className="w-full sm:w-auto">
                <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
                {hero.primaryCta.label}
              </Button>
              <Button
                href={hero.secondaryCta.href}
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                {hero.secondaryCta.label}
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Button>
            </div>

            <ul className="mt-9 flex flex-col gap-2.5 border-t border-primary/10 pt-6 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2.5">
              {hero.pillars.map((pillar) => (
                <li
                  key={pillar}
                  className="inline-flex items-center gap-2 text-sm font-medium text-text/80"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-primary">
                    <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  {pillar}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Swiper Slider Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/80 bg-white p-1.5 shadow-2xl shadow-primary/12 sm:rounded-[2rem] sm:p-2.5">
              <div className="relative overflow-hidden rounded-[1.15rem] bg-primary/5 sm:rounded-[1.5rem]">
                <Swiper
                  modules={[Autoplay, EffectFade, Pagination]}
                  effect="fade"
                  fadeEffect={{ crossFade: true }}
                  loop
                  speed={900}
                  autoplay={{
                    delay: 4800,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }}
                  pagination={{ clickable: true }}
                  onSwiper={setSwiperInstance}
                  className="hero-swiper aspect-[5/4] w-full sm:aspect-[4/3]"
                >
                  {hero.slides.map((slide, index) => (
                    <SwiperSlide key={slide.id} className="relative overflow-hidden">
                      <img
                        src={slide.image}
                        alt={slide.alt}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        className="hero-slide-img h-full w-full object-cover"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/75 via-primary/15 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute bottom-9 left-3.5 right-20 sm:bottom-12 sm:left-6 sm:right-28">
                        <span className="inline-block max-w-full truncate rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.07em] text-white backdrop-blur-md sm:px-3 sm:py-1 sm:text-[11px]">
                          {slide.label}
                        </span>
                        <p className="mt-1.5 line-clamp-2 font-display text-sm font-medium leading-snug text-white sm:mt-2 sm:text-lg lg:text-xl">
                          {slide.caption}
                        </p>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>

                {/* Custom Slider Controls */}
                <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 sm:bottom-5 sm:right-5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => swiperInstance?.slidePrev()}
                    aria-label="Previous hero slide"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/85 text-primary shadow-sm backdrop-blur-md transition-all hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-10 sm:w-10 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => swiperInstance?.slideNext()}
                    aria-label="Next hero slide"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/85 text-primary shadow-sm backdrop-blur-md transition-all hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-10 sm:w-10 cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Temporary Illustrative Visual Tag */}
                <span className="pointer-events-none absolute right-2.5 top-2.5 z-10 rounded-full bg-primary/70 px-2.5 py-0.5 text-[10px] font-medium text-white/95 backdrop-blur-md sm:right-4 sm:top-4 sm:px-3 sm:py-1 sm:text-[11px]">
                  {hero.visualBadge}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
