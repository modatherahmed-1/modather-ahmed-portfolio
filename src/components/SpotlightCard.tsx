import { type MouseEvent, type ReactNode, useState } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Interactive glass surface with cursor-tracking soft electric-blue spotlight
 * AND crisp border illumination that follows the mouse smoothly.
 * Respects hover capability & reduced motion via CSS.
 */
export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setCoords({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  return (
    <div
      data-interactive="true"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`glass-panel glass-panel-hover relative overflow-hidden rounded-2xl ${className}`}
    >
      {/* Inner soft surface spotlight */}
      <div
        aria-hidden="true"
        className="spotlight-layer pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(460px circle at ${coords.x}px ${coords.y}px, rgba(168, 85, 247, 0.11), transparent 65%)`,
        }}
      />

      {/* Interactive hairline border glow following cursor */}
      <div
        aria-hidden="true"
        className="spotlight-layer pointer-events-none absolute inset-0 rounded-[inherit] p-px transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(300px circle at ${coords.x}px ${coords.y}px, rgba(255, 46, 147, 0.68), transparent 60%)`,
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
