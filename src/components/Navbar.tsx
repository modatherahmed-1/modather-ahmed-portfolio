import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import { BrandMark } from './BrandMark';
import { Magnetic } from './Magnetic';

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollFrame = useRef<number | null>(null);

  useEffect(() => {
    const updateNavigation = () => {
      setScrolled(window.scrollY > 28);

      const activationLine = window.innerWidth < 768 ? 100 : 150;
      let currentId = 'home';

      NAV_ITEMS.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= activationLine) {
          currentId = id;
        }
      });

      const atPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;

      setActiveId(atPageBottom ? 'contact' : currentId);
    };

    updateNavigation();
    window.addEventListener('scroll', updateNavigation, { passive: true });
    window.addEventListener('resize', updateNavigation);

    return () => {
      window.removeEventListener('scroll', updateNavigation);
      window.removeEventListener('resize', updateNavigation);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);

    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (!target) return;

      // Keep the existing navbar offsets for desktop and mobile.
      const headerOffset = window.innerWidth < 768 ? 76 : 100;
      const destination = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - headerOffset,
      );
      const start = window.scrollY;
      const distance = destination - start;

      if (scrollFrame.current !== null) {
        cancelAnimationFrame(scrollFrame.current);
        scrollFrame.current = null;
      }

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.scrollTo(0, destination);
        return;
      }

      const duration = 620;
      const startTime = performance.now();

      // Quick, confident start with a smooth deceleration and precise landing.
      const easeOutQuart = (progress: number) => 1 - Math.pow(1 - progress, 4);

      const cancelOnUserInput = () => {
        if (scrollFrame.current !== null) {
          cancelAnimationFrame(scrollFrame.current);
          scrollFrame.current = null;
        }
        window.removeEventListener('wheel', cancelOnUserInput);
        window.removeEventListener('touchstart', cancelOnUserInput);
        window.removeEventListener('pointerdown', cancelOnUserInput);
        window.removeEventListener('keydown', cancelOnUserInput);
      };

      window.addEventListener('wheel', cancelOnUserInput, { passive: true, once: true });
      window.addEventListener('touchstart', cancelOnUserInput, { passive: true, once: true });
      window.addEventListener('pointerdown', cancelOnUserInput, { once: true });
      window.addEventListener('keydown', cancelOnUserInput, { once: true });

      const animateScroll = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const easedProgress = easeOutQuart(progress);

        window.scrollTo(0, start + distance * easedProgress);

        if (progress < 1) {
          scrollFrame.current = requestAnimationFrame(animateScroll);
        } else {
          scrollFrame.current = null;
          window.removeEventListener('wheel', cancelOnUserInput);
          window.removeEventListener('touchstart', cancelOnUserInput);
          window.removeEventListener('pointerdown', cancelOnUserInput);
          window.removeEventListener('keydown', cancelOnUserInput);
        }
      };

      scrollFrame.current = requestAnimationFrame(animateScroll);
    });
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#02050B]/82 py-3 backdrop-blur-xl shadow-[0_12px_40px_-20px_rgba(0,0,0,0.6)]'
          : 'border-b border-transparent bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          aria-label="Modather Ahmed Home"
          className="group rounded-xl transition-transform duration-300 hover:scale-[1.02]"
        >
          <BrandMark />
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#0B1422]/65 p-1.5 backdrop-blur-md md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`group/nav relative rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'text-white'
                    : 'text-[#A0AEC0] hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#168BFF]/45 bg-[#168BFF]/20 shadow-[0_0_20px_-4px_rgba(22,139,255,0.6)]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Magnetic strength={0.28}>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Modather Ahmed GitHub profile"
              className="social-icon-btn inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#0B1422]/75 text-[#A0AEC0]"
            >
              <Github className="h-4 w-4 transition-transform duration-200" />
            </a>
          </Magnetic>
          <Magnetic strength={0.2}>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#087BFF] px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(22,139,255,0.75)] transition-all duration-300 hover:bg-[#168BFF] hover:shadow-[0_14px_30px_-6px_rgba(22,139,255,0.9)]"
            >
              Connect
            </a>
          </Magnetic>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-[#0B1422]/80 text-white backdrop-blur-md transition-colors hover:border-[#168BFF]/50 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-[60] overflow-hidden border-t border-white/10 bg-[#02050B]/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border border-[#168BFF]/40 bg-[#168BFF]/15 text-white'
                        : 'text-[#A0AEC0] hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#087BFF]" />
                    )}
                  </a>
                );
              })}

              <div className="mt-3 flex items-center gap-3 border-t border-white/10 pt-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0B1422] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#168BFF]/55"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('contact');
                  }}
                  className="inline-flex flex-1 items-center justify-center rounded-xl bg-[#087BFF] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#168BFF]"
                >
                  Contact Me
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
