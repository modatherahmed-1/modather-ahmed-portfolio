import { motion } from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
  align = 'left',
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`mb-4 inline-flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-[#00F5FF] uppercase ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="inline-flex h-6 items-center rounded-md border border-[#00F5FF]/35 bg-[#00F5FF]/10 px-2 font-semibold text-[#00F5FF]">
          {index}
        </span>
        <span className="h-px w-8 bg-[#00F5FF]/40" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-[#A0AEC0] sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
