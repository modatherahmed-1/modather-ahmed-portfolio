import { motion } from 'framer-motion';
import {
  Code2,
  Compass,
  Database,
  Layers,
  Shield,
  Webhook,
} from 'lucide-react';
import { FOCUS_ITEMS } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

const iconMap = {
  layers: Layers,
  webhook: Webhook,
  database: Database,
  shield: Shield,
  code: Code2,
  compass: Compass,
};

export function CurrentFocus() {
  return (
    <section id="focus" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="06"
          eyebrow="Growth & Direction"
          title="WHAT I'M FOCUSED ON"
          subtitle="Core backend engineering areas I'm actively refining through study and hands-on development."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FOCUS_ITEMS.map((item, idx) => {
            const Icon = iconMap[item.iconName];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <SpotlightCard className="group h-full p-7 transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="icon-tile flex h-11 w-11 items-center justify-center rounded-xl border border-[#168BFF]/35 bg-[#168BFF]/12 text-[#52A9FF]">
                          <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3" />
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#168BFF]/75 transition-colors group-hover:text-[#52A9FF]">
                          {item.index}
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-lg font-bold tracking-tight text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#A0AEC0]">
                        {item.description}
                      </p>
                    </div>

                    <div
                      aria-hidden="true"
                      className="mt-6 h-px w-10 bg-gradient-to-r from-[#168BFF] to-transparent transition-all duration-300 group-hover:w-full"
                    />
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
