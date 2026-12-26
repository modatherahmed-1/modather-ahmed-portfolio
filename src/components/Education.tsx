import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

export function Education() {
  return (
    <section
      id="education"
      className="relative scroll-mt-24 border-y border-white/[0.06] bg-[#080B0D]/55 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="05"
          eyebrow="Academic Path"
          title="EDUCATION"
          subtitle="Building strong Computer Science fundamentals alongside hands-on backend development."
        />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="group relative mt-14 pl-8 sm:pl-12"
        >
          {/* Glowing vertical timeline spine */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-2 bottom-2 left-2.5 w-px origin-top bg-gradient-to-b from-[#00F5FF] via-[#00F5FF]/55 to-transparent sm:left-3.5"
          />

          {/* Milestone node */}
          <div
            aria-hidden="true"
            className="absolute top-8 left-0 flex h-5 w-5 items-center justify-center rounded-full border border-[#00F5FF] bg-[#000000] shadow-[0_0_20px_rgba(0, 245, 255,0.85)] transition-transform duration-300 group-hover:scale-125 group-hover:shadow-[0_0_28px_rgba(0, 245, 255,1)] sm:left-0.5 sm:h-6 sm:w-6"
          >
            <span className="h-2 w-2 rounded-full bg-[#00F5FF]" />
          </div>

          <SpotlightCard className="p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-3xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#00F5FF]/35 bg-[#00F5FF]/12 px-3.5 py-1 font-mono text-xs font-medium text-[#00F5FF]">
                  <GraduationCap className="h-3.5 w-3.5 text-[#00F5FF]" />
                  {PROFILE.level}
                </div>

                <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {PROFILE.university}
                </h3>

                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#E2E8F0]">
                  <span className="inline-flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-[#00F5FF]" />
                    <span className="font-medium">Field:</span> {PROFILE.field}
                  </span>
                  <span className="inline-flex items-center gap-2 text-[#A0AEC0]">
                    <MapPin className="h-4 w-4 text-[#00F5FF]" />
                    {PROFILE.location}
                  </span>
                </div>

                <p className="mt-5 text-base leading-relaxed text-[#A0AEC0]">
                  {PROFILE.educationDescription}
                </p>
              </div>

              {/* Clean structured info chips */}
              <div className="grid shrink-0 grid-cols-2 gap-3 sm:min-w-[260px]">
                <div className="rounded-2xl border border-white/10 bg-[#000000]/75 p-4 transition-all duration-250 hover:-translate-y-1 hover:border-[#00F5FF]/55 hover:bg-[#00F5FF]/10">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#00F5FF] uppercase">
                    Degree Track
                  </p>
                  <p className="mt-1.5 font-display text-sm font-semibold text-white">
                    Computer Science
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#000000]/75 p-4 transition-all duration-250 hover:-translate-y-1 hover:border-[#00F5FF]/55 hover:bg-[#00F5FF]/10">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#00F5FF] uppercase">
                    Level
                  </p>
                  <p className="mt-1.5 font-display text-sm font-semibold text-white">
                    Second Year
                  </p>
                </div>
                <div className="col-span-2 rounded-2xl border border-white/10 bg-[#000000]/75 p-4 transition-all duration-250 hover:-translate-y-1 hover:border-[#00F5FF]/55 hover:bg-[#00F5FF]/10">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#00F5FF] uppercase">
                    Practical Direction
                  </p>
                  <p className="mt-1.5 font-display text-sm font-semibold text-white">
                    Backend Systems &amp; Independent Projects
                  </p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
