import { useEffect, useRef } from 'react';
import { t } from '../lib/site';
import './about.css';

export function About() {
  const paragraph = useRef<HTMLParagraphElement>(null);
  const words = t.bio.split(' ');

  useEffect(() => {
    const element = paragraph.current;
    if (!element) return;

    let frame = 0;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const spans = element.querySelectorAll<HTMLSpanElement>('.about-word');

    function update() {
      frame = 0;
      if (!element) return;
      const bounds = element.getBoundingClientRect();
      const start = window.innerHeight * .88;
      const end = window.innerHeight * .38;
      const progress = motion.matches
        ? 1
        : Math.max(0, Math.min(1, (start - bounds.top) / (start - end + bounds.height * .35)));

      spans.forEach((word, index) => {
        const amount = Math.max(0, Math.min(1, progress * (spans.length + 1) - index));
        word.style.setProperty('--word-progress', `${amount * 100}%`);
      });
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    motion.addEventListener('change', schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <section className="about wrap" id="sobre" aria-labelledby="about-title">
      <h2 id="about-title">{t.about}<span>.</span></h2>
      <p ref={paragraph}>
        {words.map((word, index) => (
          <span key={index} className="about-word">{word}{index < words.length - 1 ? ' ' : ''}</span>
        ))}
      </p>
    </section>
  );
}
