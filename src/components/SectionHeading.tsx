interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  invert?: boolean;
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'left',
  invert = false,
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <div className={centered ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'}>
      {kicker && (
        <p
          className={`text-sm font-semibold tracking-wide mb-2.5 ${
            invert ? 'text-accent' : 'text-brand'
          }`}
        >
          {kicker}
        </p>
      )}
      <h2
        className={`font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-tight ${
          invert ? 'text-white' : 'text-forest'
        }`}
      >
        {title}
      </h2>
      <div
        aria-hidden="true"
        className={`mt-4 h-1 w-14 rounded-full bg-accent ${centered ? 'mx-auto' : ''}`}
      />
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed max-w-[65ch] ${
            centered ? 'mx-auto' : ''
          } ${invert ? 'text-white/80' : 'text-muted'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
