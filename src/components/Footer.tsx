import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { BrandMark } from './BrandMark';
import { Magnetic } from './Magnetic';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#080808]/85 py-10 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8 lg:px-10">
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <BrandMark />
          <p className="mt-1 text-xs text-[#A0AEC0]">
            Designed &amp; Built by Modather Ahmed. &copy; {year}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Magnetic strength={0.28}>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Modather Ahmed"
              className="social-icon-btn inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#101010]/80 text-[#A0AEC0]"
            >
              <Mail className="h-4 w-4 transition-transform duration-200" />
            </a>
          </Magnetic>
          <Magnetic strength={0.28}>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="social-icon-btn inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#101010]/80 text-[#A0AEC0]"
            >
              <Github className="h-4 w-4 transition-transform duration-200" />
            </a>
          </Magnetic>
          <Magnetic strength={0.28}>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="social-icon-btn inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#101010]/80 text-[#A0AEC0]"
            >
              <Linkedin className="h-4 w-4 transition-transform duration-200" />
            </a>
          </Magnetic>

          <span className="mx-1 h-5 w-px bg-white/12" aria-hidden="true" />

          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="social-icon-btn group inline-flex h-9 items-center gap-1.5 rounded-full border border-white/12 bg-[#101010]/80 px-3.5 font-mono text-xs text-[#A0AEC0]"
            >
              <ArrowUp className="h-3.5 w-3.5 text-[#D4A017] transition-transform duration-250 group-hover:-translate-y-0.5" />
              Top
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
