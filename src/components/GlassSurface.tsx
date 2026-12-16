import { useEffect, useRef, type ReactNode } from 'react';
import { squircleObserver } from 'corner-smoothing';
import { LiquidGlass } from '@sohumsuthar/liquid-glass';
import '@sohumsuthar/liquid-glass/css/liquid-glass-core.css';
import './glass-surface.css';

type GlassSurfaceProps = {
  children: ReactNode;
  className?: string;
  variant: 'clear' | 'regular';
};

export function GlassSurface({ children, className, variant }: GlassSurfaceProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (variant !== 'clear' || typeof ResizeObserver === 'undefined') return;
    const surface = contentRef.current?.closest('.glass-surface');
    const layers = surface?.querySelectorAll<HTMLElement>(
      ':scope > :is(.liquid-glass-effect, .liquid-glass-tint, .liquid-glass-shine)',
    );
    if (!layers) return;

    // Clip each optical layer so the parent doesn't mask its own backdrop.
    const observers = Array.from(layers, (layer) =>
      squircleObserver(layer, { cornerRadius: 18, cornerSmoothing: 0.6 }),
    );

    return () => {
      observers.forEach((observer) => observer.disconnect());
      layers.forEach((layer) => layer.style.removeProperty('clip-path'));
    };
  }, [variant]);

  return (
    <LiquidGlass
      className={`glass-surface ${className ?? ''}`}
      variant={variant}
      lens
      lensOptions={{ bezel: variant === 'regular' ? 8 : 12, dispersion: false }}
    >
      <div className="glass-content-marker" ref={contentRef}>{children}</div>
    </LiquidGlass>
  );
}
