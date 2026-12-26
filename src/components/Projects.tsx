import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { Magnetic } from './Magnetic';
import { InventoryVisual, TaskFlowVisual } from './ProjectVisuals';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';
import { TechIcon } from './TechIcons';

export function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="04"
          eyebrow="Selected Work"
          title="FEATURED PROJECTS"
          subtitle="Some of the applications I've built while developing my backend engineering skills."
        />

        <div className="mt-14 space-y-12">
          {PROJECTS.map((project, index) => {
            const isCompleted = project.status === 'Completed';
            const isReversed = index % 2 === 1;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <SpotlightCard className="group relative rounded-3xl p-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 sm:p-8 lg:p-10">
                {/* Top corner glow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-28 h-64 w-64 rounded-full bg-[#D4A017]/15 blur-[90px] transition-opacity duration-500 group-hover:opacity-100 ${
                    isReversed ? '-left-20' : '-right-20'
                  }`}
                />

                <div className="relative z-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Visual Architecture Column */}
                  <div
                    className={`min-w-0 lg:col-span-5 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    {project.variant === 'inventory' ? (
                      <InventoryVisual />
                    ) : (
                      <TaskFlowVisual />
                    )}
                  </div>

                  {/* Project Details Column */}
                  <div
                    className={`flex min-w-0 flex-col justify-between lg:col-span-7 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      {/* Meta row: Project Index & Status */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[#D4A017] uppercase">
                          Project {project.index}
                        </span>

                        <span
                          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-xs font-medium ${
                            isCompleted
                              ? 'border-[#D4A017]/45 bg-[#D4A017]/15 text-[#D1D5DB]'
                              : 'border-[#D4A017]/45 bg-[#101010] text-[#E2E8F0]'
                          }`}
                        >
                          <span className="relative flex h-2 w-2">
                            {!isCompleted && (
                              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#D4A017]" />
                            )}
                            <span
                              className={`relative inline-flex h-2 w-2 rounded-full ${
                                isCompleted ? 'bg-[#D4A017]' : 'bg-[#D4A017]'
                              }`}
                            />
                          </span>
                          {project.status}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                        {project.name}
                      </h3>
                      <p className="mt-1.5 font-mono text-xs text-[#D4A017] sm:text-sm">
                        {project.tagline}
                      </p>

                      <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A0AEC0]">
                        {project.description}
                      </p>

                      {/* Key Features */}
                      <div className="mt-7">
                        <p className="mb-3 font-mono text-[11px] font-semibold tracking-[0.2em] text-[#A0AEC0] uppercase">
                          Key Features
                        </p>
                        <ul className="grid gap-x-4 gap-y-2.5 sm:grid-cols-2">
                          {project.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2.5 text-sm text-[#E2E8F0] transition-transform duration-200 hover:translate-x-0.5 hover:text-white"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A017]" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Stack badges & GitHub CTA */}
                    <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="tech-badge inline-flex items-center gap-1.5 rounded-lg border border-[#D4A017]/25 bg-[#000000]/85 px-3 py-1.5 font-mono text-xs font-medium text-[#D1D5DB]"
                          >
                            <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0 text-[#D4A017]" />
                            {tech}
                          </span>
                        ))}
                      </div>

                      <Magnetic strength={0.2}>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-shimmer group/btn inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#D4A017]/55 bg-[#D4A017] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(212, 160, 23,0.8)] transition-all duration-300 hover:bg-[#D4A017] hover:shadow-[0_14px_34px_-8px_rgba(212, 160, 23,0.95)]"
                        >
                          <Github className="h-4 w-4 transition-transform duration-200 group-hover/btn:-rotate-6 group-hover/btn:scale-110" />
                          <span>View on GitHub</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </a>
                      </Magnetic>
                    </div>
                  </div>
                </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
