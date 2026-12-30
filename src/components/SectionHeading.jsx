import { motion } from 'framer-motion';

function SectionHeading({
  eyebrow,
  heading,
  description,
  align = 'center',
  tone = 'light',
  className = '',
}) {
  const isCenter = align === 'center';
  const isDark = tone === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={[
        'flex flex-col gap-3',
        isCenter ? 'mx-auto max-w-2xl items-center text-center' : 'max-w-xl items-start text-left',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {eyebrow && (
        <span
          className={[
            'inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.08em]',
            isDark
              ? 'border border-white/15 bg-white/10 text-accent'
              : 'border border-accent/30 bg-accent/10 text-primary',
          ].join(' ')}
        >
          <span
            className={['h-1.5 w-1.5 rounded-full', isDark ? 'bg-accent' : 'bg-accent'].join(' ')}
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      )}

      <h2
        className={[
          'text-[clamp(1.65rem,4vw,2.25rem)] font-semibold tracking-[-0.025em] leading-[1.16]',
          isDark ? 'text-white' : 'text-primary',
        ].join(' ')}
      >
        {heading}
      </h2>

      {description && (
        <p
          className={[
            'text-[15px] leading-relaxed sm:text-base',
            isDark ? 'text-white/75' : 'text-text/75',
          ].join(' ')}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}

export default SectionHeading;
