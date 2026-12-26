import { useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

/**
 * Pure ambient mouse-following spotlight illumination.
 * - Soft, wide, diffused blue radial light reflection illuminating the dark #02050B surface.
 * - NO circular cursor dot, NO outlined ring, NO trail, NO custom cursor.
 * - Smoothly fades out when the cursor leaves the page.
 * - Automatically disabled on touch devices and prefers-reduced-motion.
 */
export function CursorGlow() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);

  // Silky, damped ambient light inertia
  const smoothX = useSpring(rawX, { stiffness: 105, damping: 24, mass: 0.55 });
  const smoothY = useSpring(rawY, { stiffness: 105, damping: 24, mass: 0.55 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }

    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setEnabled(mediaQuery.matches);
    sync();

    mediaQuery.addEventListener('change', sync);
    return () => mediaQuery.removeEventListener('change', sync);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
    };

    const handleLeave = () => {
      setVisible(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('blur', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('blur', handleLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 h-[780px] w-[780px] will-change-transform"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              'radial-gradient(circle, rgba(168, 85, 247, 0.14) 0%, rgba(255, 46, 147, 0.06) 32%, rgba(168, 85, 247, 0.018) 56%, transparent 74%)',
          }}
        />
      </motion.div>
    </div>
  );
}
