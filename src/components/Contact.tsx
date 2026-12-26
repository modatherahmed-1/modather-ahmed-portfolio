import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Magnetic } from './Magnetic';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mailto if clipboard API is unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 pt-20 pb-28 sm:pt-28 sm:pb-36"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <SpotlightCard className="relative rounded-[2rem] border-[#D4A017]/30 p-8 sm:p-12 lg:p-16">
          {/* Ambient blue backlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[520px] -translate-x-1/2 rounded-full bg-[#D4A017]/22 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-30"
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            <SectionHeading
              index="07"
              eyebrow="Get In Touch"
              title="LET'S CONNECT"
              subtitle={PROFILE.contactText}
              align="center"
            />

            {/* Direct email display + copy button */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-white/12 bg-[#000000]/85 px-5 py-3.5 backdrop-blur-md transition-all duration-300 hover:border-[#D4A017]/55 hover:shadow-[0_12px_32px_-16px_rgba(212, 160, 23,0.85)]">
              <Mail className="h-4 w-4 text-[#D4A017]" />
              <a
                href={`mailto:${PROFILE.email}`}
                className="link-underline font-mono text-sm font-medium text-white transition-colors hover:text-[#D4A017] sm:text-base"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#101010] px-2.5 py-1.5 font-mono text-[11px] font-medium text-[#A0AEC0] transition-all duration-250 hover:scale-[1.03] hover:border-[#D4A017]/55 hover:bg-[#D4A017]/15 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#D4A017]" />
                    <span className="text-[#D4A017]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Direct phone contact */}
            <a
              href={`tel:${PROFILE.phone}`}
              className="mt-4 inline-flex items-center justify-center gap-3 rounded-2xl border border-white/12 bg-[#000000]/85 px-5 py-3.5 font-mono text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-[#D4A017]/55 hover:text-[#D4A017] sm:text-base"
              aria-label={`Call ${PROFILE.phone}`}
            >
              <Phone className="h-4 w-4 text-[#D4A017]" />
              {PROFILE.phone}
            </a>

            {/* Action buttons */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Magnetic strength={0.2}>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="btn-shimmer group inline-flex items-center gap-2.5 rounded-full bg-[#D4A017] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(212, 160, 23,0.85)] transition-all duration-300 hover:bg-[#D4A017] hover:shadow-[0_18px_40px_-10px_rgba(212, 160, 23,0.95)]"
                >
                  <Mail className="h-4 w-4 transition-transform duration-250 group-hover:scale-110" />
                  Email Me
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>

              <Magnetic strength={0.2}>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-white/18 bg-[#101010]/85 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#D4A017]/65 hover:bg-[#D4A017]/15 hover:shadow-[0_14px_32px_-16px_rgba(212, 160, 23,0.85)]"
                >
                  <Linkedin className="h-4 w-4 text-[#D4A017] transition-transform duration-250 group-hover:scale-110" />
                  LinkedIn
                </a>
              </Magnetic>

              <Magnetic strength={0.2}>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-white/18 bg-[#101010]/85 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#D4A017]/65 hover:bg-[#D4A017]/15 hover:shadow-[0_14px_32px_-16px_rgba(212, 160, 23,0.85)]"
                >
                  <Github className="h-4 w-4 text-[#D4A017] transition-transform duration-250 group-hover:scale-110 group-hover:-rotate-6" />
                  GitHub
                </a>
              </Magnetic>
            </div>

            {/* Subtle location & availability footer */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/10 pt-6 font-mono text-xs text-[#A0AEC0]">
              <span className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
                <MapPin className="h-3.5 w-3.5 text-[#D4A017]" />
                {PROFILE.location}
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-[#D4A017]/60 sm:inline-block" />
              <span>Open to Backend Internship &amp; Junior Opportunities</span>
            </div>
          </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
