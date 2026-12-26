import { motion } from 'framer-motion';

export function BackgroundCanvas() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Ultra-dark obsidian black base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 42% at 50% -12%, rgba(168, 85, 247, 0.09), transparent 62%), linear-gradient(180deg, #02050B 0%, #050911 50%, #02050B 100%)',
        }}
      />

      {/* Whisper-subtle architectural grid lines */}
      <div className="bg-grid-blueprint absolute inset-0 opacity-60" />

      {/* Deep obsidian edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, transparent 18%, rgba(2, 5, 11, 0.88) 100%)',
        }}
      />

      {/* Very restrained ambient blue depth accents (keeps site almost-black) */}
      <motion.div
        animate={{
          x: [0, 28, 0],
          y: [0, -20, 0],
          opacity: [0.06, 0.1, 0.06],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-32 right-[-12%] h-[520px] w-[520px] rounded-full bg-[#A855F7]/25 blur-[160px]"
      />
      <motion.div
        animate={{
          x: [0, -24, 0],
          y: [0, 24, 0],
          opacity: [0.04, 0.08, 0.04],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[44%] -left-[14%] h-[480px] w-[480px] rounded-full bg-[#A855F7]/22 blur-[165px]"
      />
    </div>
  );
}
