import { motion } from 'framer-motion';
import {
  ArrowDown,
  Download,
  ArrowUpRight,
  Github,
  Mail,
  MapPin,
  Server,
  Terminal,
} from 'lucide-react';
import portraitImg from '../assets/modather-ahmed.jpg';
import { PROFILE } from '../data/portfolio';
import { Magnetic } from './Magnetic';

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function Hero() {
  const downloadCv = async () => {
    const response = await fetch('/Modather_Ahmed_CV.pdf.b64');
    if (!response.ok) return;

    const base64 = (await response.text()).trim();
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);

    for (let index = 0; index < binary.length; index += 1) {
      bytes[index] = binary.charCodeAt(index);
    }

    const pdf = new Blob([bytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(pdf);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Modather_Ahmed_CV.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32 lg:pb-24"
    >
      {/* Subtle hero radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[680px] w-[1080px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#168BFF]/10 blur-[140px]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column — Typography & CTA */}
          <div className="lg:col-span-7">
            {/* Open to opportunities status indicator */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.05}
              className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#168BFF]/35 bg-[#0B1422]/85 px-4 py-2 backdrop-blur-md shadow-[0_8px_28px_-14px_rgba(22,139,255,0.65)]"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#087BFF]" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#3DA3FF]" />
              </span>
              <span className="font-mono text-xs font-medium tracking-wide text-[#E2E8F0]">
                {PROFILE.status}
              </span>
            </motion.div>

            {/* Intro line */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.14}
              className="mb-3 flex items-center gap-3 font-mono text-xs font-semibold tracking-[0.28em] text-[#52A9FF] uppercase sm:text-sm"
            >
              <span className="h-px w-8 bg-[#087BFF]" aria-hidden="true" />
              {PROFILE.intro}
            </motion.p>

            {/* Main heading with masked line reveal */}
            <h1 className="font-display text-[2.85rem] leading-[1.02] font-bold tracking-tight text-white sm:text-6xl lg:text-[4.6rem] xl:text-[5.2rem]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.22,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  {PROFILE.firstName}
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.34,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block bg-gradient-to-r from-white via-[#CFE6FF] to-[#168BFF] bg-clip-text text-transparent"
                >
                  {PROFILE.lastName}
                </motion.span>
              </span>
            </h1>

            {/* Professional Title */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.44}
              className="mt-5 flex flex-wrap items-center gap-3"
            >
              <span className="font-display text-xl font-semibold text-white sm:text-2xl">
                {PROFILE.title}
              </span>
              <span className="hidden h-1.5 w-1.5 rounded-full bg-[#087BFF] sm:inline-block" />
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A0AEC0] sm:text-sm">
                <MapPin className="h-3.5 w-3.5 text-[#168BFF]" />
                {PROFILE.location}
              </span>
            </motion.div>

            {/* Bio description */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.54}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#A0AEC0] sm:text-lg"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.64}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic strength={0.2}>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('projects');
                  }}
                  className="btn-shimmer group inline-flex items-center gap-2.5 rounded-full bg-[#087BFF] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(22,139,255,0.85)] transition-all duration-300 hover:bg-[#168BFF] hover:shadow-[0_18px_40px_-10px_rgba(22,139,255,0.95)]"
                >
                  Explore My Work
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>

              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={downloadCv}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#168BFF]/40 bg-[#168BFF]/10 px-7 py-3.5 text-sm font-semibold text-[#DCEEFF] backdrop-blur-md transition-all duration-300 hover:border-[#168BFF]/75 hover:bg-[#168BFF]/20 hover:text-white hover:shadow-[0_14px_32px_-16px_rgba(22,139,255,0.85)]"
                >
                  <Download className="h-4 w-4 text-[#52A9FF] transition-transform duration-300 group-hover:translate-y-0.5" />
                  Download CV
                </button>
              </Magnetic>

              <Magnetic strength={0.2}>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-white/18 bg-[#0B1422]/75 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-[#168BFF]/65 hover:bg-[#168BFF]/15 hover:shadow-[0_14px_32px_-16px_rgba(22,139,255,0.85)]"
                >
                  <Mail className="h-4 w-4 text-[#52A9FF] transition-transform duration-300 group-hover:scale-110" />
                  Contact Me
                </a>
              </Magnetic>

              <Magnetic strength={0.22}>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-transparent px-5 py-3.5 text-sm font-medium text-[#A0AEC0] transition-all duration-300 hover:border-[#168BFF]/50 hover:bg-[#168BFF]/10 hover:text-white"
                >
                  <Github className="h-4 w-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
                  GitHub
                </a>
              </Magnetic>
            </motion.div>

            {/* Clean factual metadata strip */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.76}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 font-mono text-xs text-[#A0AEC0]"
            >
              {[
                'PHP & Laravel',
                'RESTful APIs',
                'MySQL & Eloquent ORM',
                'CS Student · Year 2',
              ].map((item) => (
                <span
                  key={item}
                  className="flex cursor-default items-center gap-2 transition-colors duration-250 hover:text-white"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#087BFF]" />
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right column — Creative Portrait Composition */}
          <div className="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:ml-auto lg:max-w-[440px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group/portrait relative"
            >
              {/* Soft electric blue aura behind frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[2.75rem] bg-gradient-to-tr from-[#168BFF]/35 via-[#168BFF]/10 to-transparent blur-2xl transition-all duration-500 group-hover/portrait:from-[#168BFF]/50 group-hover/portrait:via-[#168BFF]/20"
              />

              {/* Tilted architectural wireframe offset plate */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2.25rem] border border-[#168BFF]/25 bg-gradient-to-br from-[#168BFF]/10 via-transparent to-[#0B1422]/40 rotate-[2.5deg] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/portrait:rotate-[4deg] group-hover/portrait:scale-[1.015] group-hover/portrait:border-[#168BFF]/50"
              />

              {/* Dot-matrix corner accent */}
              <div
                aria-hidden="true"
                className="bg-dot-matrix absolute -top-7 -left-7 h-28 w-28 opacity-75 transition-opacity duration-500 group-hover/portrait:opacity-100"
              />

              {/* Main portrait frame */}
              <div
                data-interactive="true"
                className="relative overflow-hidden rounded-[2rem] border border-[#168BFF]/40 bg-[#0B1422] p-2.5 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.75),0_0_50px_-20px_rgba(22,139,255,0.55)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/portrait:border-[#52A9FF]/75 group-hover/portrait:shadow-[0_34px_90px_-24px_rgba(0,0,0,0.8),0_0_70px_-18px_rgba(22,139,255,0.8)]"
              >
                {/* Architectural corner markers */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 left-4 z-20 h-4 w-4 border-t-2 border-l-2 border-[#168BFF]/80 transition-all duration-300 group-hover/portrait:h-5 group-hover/portrait:w-5 group-hover/portrait:border-[#7CC0FF]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 right-4 z-20 h-4 w-4 border-t-2 border-r-2 border-[#168BFF]/80 transition-all duration-300 group-hover/portrait:h-5 group-hover/portrait:w-5 group-hover/portrait:border-[#7CC0FF]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 left-4 z-20 h-4 w-4 border-b-2 border-l-2 border-[#168BFF]/80 transition-all duration-300 group-hover/portrait:h-5 group-hover/portrait:w-5 group-hover/portrait:border-[#7CC0FF]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 bottom-4 z-20 h-4 w-4 border-r-2 border-b-2 border-[#168BFF]/80 transition-all duration-300 group-hover/portrait:h-5 group-hover/portrait:w-5 group-hover/portrait:border-[#7CC0FF]"
                />

                {/* Authentic portrait container — zero face edits or heavy filters */}
                <div className="relative aspect-[4/4.6] overflow-hidden rounded-[1.5rem] bg-gradient-to-b from-[#EDF2F7] via-[#F4F7FB] to-[#DDE5EE]">
                  <motion.img
                    src={portraitImg}
                    alt="Modather Ahmed — Junior Backend Developer"
                    initial={{ scale: 1.06, opacity: 0.85 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      duration: 0.95,
                      delay: 0.36,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full w-full object-cover object-top brightness-[0.98] contrast-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/portrait:scale-[1.035]"
                  />

                  {/* Subtle studio edge vignette to harmonize bright backdrop with obsidian frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[1.5rem] shadow-[inset_0_0_60px_rgba(2,5,11,0.3)]"
                  />

                  {/* Delicate top obsidian ambient wash */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#02050B]/22 to-transparent"
                  />

                  {/* Delicate bottom integration gradient over lower suit edge only */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#02050B]/92 via-[#02050B]/35 to-transparent"
                  />

                  {/* Integrated bottom caption bar */}
                  <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between rounded-xl border border-white/15 bg-[#02050B]/78 px-3.5 py-2.5 backdrop-blur-md">
                    <div>
                      <p className="font-display text-xs font-semibold tracking-wide text-white">
                        Modather Ahmed
                      </p>
                      <p className="font-mono text-[10px] text-[#A0AEC0]">
                        Menoufia University · CS
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#168BFF]/40 bg-[#168BFF]/15 px-2.5 py-1 font-mono text-[10px] font-medium text-[#7CC0FF]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#087BFF]" />
                      PHP / Laravel
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating badge — top right */}
              <motion.div
                initial={{ opacity: 0, x: 18, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="animate-float-slow absolute -top-6 -right-5 z-30 hidden items-center gap-2.5 rounded-2xl border border-[#168BFF]/40 bg-[#02050B]/92 px-3.5 py-2.5 backdrop-blur-xl shadow-[0_18px_40px_-14px_rgba(0,0,0,0.8),0_0_24px_-12px_rgba(22,139,255,0.65)] transition-all duration-300 hover:scale-105 hover:border-[#7CC0FF]/80 group-hover/portrait:-translate-y-1 sm:flex"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#168BFF]/40 bg-[#168BFF]/18 text-[#52A9FF]">
                  <Server className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-xs font-semibold text-white">
                    RESTful APIs
                  </p>
                  <p className="font-mono text-[10px] text-[#A0AEC0]">
                    Sanctum &amp; RBAC
                  </p>
                </div>
              </motion.div>

              {/* Floating badge — mid left (clear of bottom caption bar) */}
              <motion.div
                initial={{ opacity: 0, x: -18, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, delay: 0.84, ease: [0.22, 1, 0.36, 1] }}
                className="animate-float-slower absolute bottom-28 -left-9 z-30 hidden items-center gap-2.5 rounded-2xl border border-[#168BFF]/40 bg-[#02050B]/92 px-3.5 py-2.5 backdrop-blur-xl shadow-[0_18px_40px_-14px_rgba(0,0,0,0.8),0_0_24px_-12px_rgba(22,139,255,0.65)] transition-all duration-300 hover:scale-105 hover:border-[#7CC0FF]/80 group-hover/portrait:-translate-x-1 sm:flex"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#168BFF]/40 bg-[#168BFF]/18 text-[#52A9FF]">
                  <Terminal className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] font-medium text-white">
                    focus: &quot;backend&quot;
                  </p>
                  <p className="font-mono text-[10px] text-[#A0AEC0]">
                    MySQL · Clean Code
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll down cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.05, duration: 0.6 }}
          className="mt-14 flex justify-center lg:mt-16"
        >
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            aria-label="Scroll to About Me section"
            className="group inline-flex flex-col items-center gap-2 text-xs font-mono tracking-[0.2em] text-[#A0AEC0] uppercase transition-colors hover:text-white"
          >
            <span>Scroll</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-9 w-6 items-center justify-center rounded-full border border-white/20 bg-[#0B1422]/60 transition-colors group-hover:border-[#168BFF]/60"
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#52A9FF]" />
            </motion.span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
