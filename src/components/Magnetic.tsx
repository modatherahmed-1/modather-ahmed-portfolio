import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Subtle magnetic hover pull for primary CTA buttons & social icon links.
 * Disabled automatically on touch devices & prefers-reduced-motion.
 */
export function Magnetic({
  children,
  className = '',
  strength = 0.2,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 280, damping: 20, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 280, damping: 20, mass: 0.35 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      setCanHover(false);
      return;
    }
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [prefersReducedMotion]);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!canHover || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    const maxOffset = 7;
    rawX.set(Math.max(-maxOffset, Math.min(maxOffset, offsetX * strength)));
    rawY.set(Math.max(-maxOffset, Math.min(maxOffset, offsetY * strength)));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={canHover ? { x, y } : undefined}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}
