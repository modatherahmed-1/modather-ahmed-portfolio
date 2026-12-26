import { motion } from 'framer-motion';
import { GraduationCap, Server, Sparkles } from 'lucide-react';
import { ABOUT_CARDS, PROFILE } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

const iconMap = {
  graduation: GraduationCap,
  server: Server,
  sparkles: Sparkles,
};

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left column — Editorial bio & structured developer profile card */}
          <div className="min-w-0 lg:col-span-7">
            <SectionHeading
              index="02"
              eyebrow="Profile & Mindset"
              title="ABOUT ME"
              subtitle={PROFILE.aboutSubheading}
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 space-y-5 text-base leading-[1.8] text-[#A0AEC0] sm:text-[1.0625rem]"
            >
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Clean backend-inspired identity snippet */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel glass-panel-hover mt-10 overflow-hidden rounded-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 bg-[#000000]/70 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D4A017]/55" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="ml-2 font-mono text-xs text-[#A0AEC0]">
                    developer_profile.php
                  </span>
                </div>
                <span className="font-mono text-[10px] tracking-widest text-[#D4A017] uppercase">
                  PHP 8.x
                </span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-xs leading-7 text-[#E2E8F0] sm:text-[13px]">
                <code>
                  <span className="text-[#D4A017]">return</span> [
                  {'\n'}
                  {'  '}
                  <span className="text-[#D4A017]">&apos;name&apos;</span>
                  {'       => '}
                  <span className="text-white">&apos;Modather Ahmed&apos;</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-[#D4A017]">&apos;role&apos;</span>
                  {'       => '}
                  <span className="text-white">
                    &apos;Junior Backend Developer&apos;
                  </span>
                  ,{'\n'}
                  {'  '}
                  <span className="text-[#D4A017]">&apos;education&apos;</span>
                  {'  => '}
                  <span className="text-white">
                    &apos;Menoufia University · CS (Year 2)&apos;
                  </span>
                  ,{'\n'}
                  {'  '}
                  <span className="text-[#D4A017]">&apos;core_stack&apos;</span>
                  {' => ['}
                  <span className="text-[#D1D5DB]">&apos;PHP&apos;</span>,{' '}
                  <span className="text-[#D1D5DB]">&apos;Laravel&apos;</span>,{' '}
                  <span className="text-[#D1D5DB]">&apos;MySQL&apos;</span>,{' '}
                  <span className="text-[#D1D5DB]">&apos;Sanctum&apos;</span>],
                  {'\n'}
                  {'  '}
                  <span className="text-[#D4A017]">&apos;location&apos;</span>
                  {'   => '}
                  <span className="text-white">&apos;Menoufia, Egypt&apos;</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-[#D4A017]">&apos;seeking&apos;</span>
                  {'    => '}
                  <span className="text-[#D4A017]">
                    &apos;Backend Internship / Junior Role&apos;
                  </span>
                  ,{'\n'}
                  ];
                </code>
              </pre>
            </motion.div>
          </div>

          {/* Right column — Three visual information cards */}
          <div className="grid min-w-0 gap-5 sm:grid-cols-1 lg:col-span-5 lg:mt-14">
            {ABOUT_CARDS.map((card, index) => {
              const Icon = iconMap[card.iconName];
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <SpotlightCard className="group p-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5">
                    <div className="flex items-start gap-4">
                      <div className="icon-tile flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4A017]/35 bg-[#D4A017]/12 text-[#D4A017] shadow-[0_8px_24px_-12px_rgba(212, 160, 23,0.8)]">
                        <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-lg font-semibold text-white">
                            {card.title}
                          </h3>
                          <span className="font-mono text-[11px] text-[#D4A017]/80">
                            0{index + 1}
                          </span>
                        </div>
                        <p className="mt-1 font-mono text-xs text-[#D4A017]">
                          {card.subtitle}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-[#A0AEC0]">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
