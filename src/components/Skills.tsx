import { motion } from 'framer-motion';
import { Code2, Container, Database, Layout, Server } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';
import { TechIcon } from './TechIcons';

const iconMap = {
  server: Server,
  database: Database,
  code: Code2,
  layout: Layout,
  container: Container,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-24 border-y border-white/[0.06] bg-[#080B0D]/55 py-24 sm:py-32"
    >
      {/* Subtle section accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#D4A017]/50 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Capabilities"
            title="TECHNICAL SKILLS"
            subtitle="Technologies, databases, styling tools, programming foundations, and DevOps workflow I use."
          />
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="hidden items-center gap-2 rounded-full border border-[#D4A017]/30 bg-[#000000]/80 px-4 py-2 font-mono text-xs text-[#A0AEC0] transition-all duration-300 hover:border-[#D4A017]/60 hover:text-white lg:inline-flex"
          >
            <span className="h-2 w-2 rounded-full bg-[#D4A017]" />
            5 Core Categories · Practical Stack
          </motion.div>
        </div>

        {/* Balanced 2-row Bento Grid: (6 + 6) over (4 + 4 + 4) */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-12">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = iconMap[category.iconName];
            const colSpan =
              category.colSpan === 'half' ? 'lg:col-span-6' : 'lg:col-span-4';

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`min-w-0 ${colSpan}`}
              >
                <SpotlightCard className="group h-full p-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 sm:p-7">
                  <div className="flex h-full flex-col">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div className="icon-tile flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#D4A017]/40 bg-gradient-to-br from-[#D4A017]/18 to-[#11181C] text-[#D4A017] shadow-[0_10px_28px_-12px_rgba(212, 160, 23,0.8)]">
                          <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] tracking-[0.18em] text-[#D4A017] sm:text-[11px]">
                            {category.code}
                          </p>
                          <h3 className="mt-1 font-display text-lg font-bold tracking-wide text-white sm:text-xl">
                            {category.title}
                          </h3>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-lg border border-white/10 bg-[#000000]/75 px-2 py-1 font-mono text-[10px] text-[#A0AEC0] transition-colors duration-300 group-hover:border-[#D4A017]/40 group-hover:text-[#E2E8F0]">
                        0{category.skills.length}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#A0AEC0]">
                      {category.summary}
                    </p>

                    {/* Skill pills with official tech icons */}
                    <ul className="mt-6 flex flex-wrap gap-2.5 pt-1">
                      {category.skills.map((skill, skillIdx) => (
                        <motion.li
                          key={skill}
                          initial={{ opacity: 0, scale: 0.92 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            duration: 0.35,
                            delay: idx * 0.05 + skillIdx * 0.035,
                          }}
                          className="tech-badge inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#000000]/85 px-3 py-2 text-xs font-medium text-[#EDF2F7] sm:text-sm"
                        >
                          <TechIcon
                            name={skill}
                            className="h-4 w-4 shrink-0 text-[#D4A017] transition-transform duration-250 group-hover/badge:scale-110"
                          />
                          <span>{skill}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
