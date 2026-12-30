const VARIANT_CLASSES = {
  primary:
    'bg-primary text-white hover:bg-primary/90 focus-visible:ring-primary/40 shadow-sm shadow-primary/15',
  accent:
    'bg-accent text-text hover:bg-accent/90 focus-visible:ring-accent/40 shadow-sm shadow-accent/20',
  secondary:
    'bg-white text-primary border border-primary/20 hover:border-primary/40 hover:bg-background focus-visible:ring-primary/30',
  outlineLight:
    'bg-transparent text-white border border-white/35 hover:bg-white/10 focus-visible:ring-white/40',
  ghost:
    'bg-transparent text-primary hover:bg-primary/5 focus-visible:ring-primary/30',
};

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-sm gap-2',
  md: 'px-6 py-3 text-sm sm:text-[15px] gap-2.5',
  lg: 'px-7 py-3.5 text-[15px] gap-2.5',
};

function Button({
  as = 'button',
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const classes = [
    'inline-flex items-center justify-center rounded-full font-medium tracking-[-0.01em] transition-all duration-200 ease-out cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed',
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (as === 'a' || href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

export default Button;
