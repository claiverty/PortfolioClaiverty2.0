import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Download, Github, Linkedin, MapPin } from 'lucide-react';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import { lang, t } from '../lib/site';
import { useTheme } from '../lib/theme';
import { HeroPortrait, portraitZoom } from './HeroPortrait';
import './hero.css';

const profileLinks = [
  { label: 'GitHub', href: 'https://github.com/claiverty', icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/claiverty/', icon: Linkedin },
  { label: lang === 'pt' ? 'Currículo' : 'Résumé', href: '/cv/claiverty.pdf', icon: Download },
];

const brushLife = 750;
const brushSpacing = 7;
const brushLimit = 64;

type BrushSample = { x: number; y: number; radius: number; time: number };

function brushStamp(x: number, y: number, radius: number) {
  const rx = radius * 1.16;
  const ry = radius * .84;
  return `M ${x - rx} ${y} a ${rx} ${ry} 0 1 0 ${2 * rx} 0 a ${rx} ${ry} 0 1 0 ${-2 * rx} 0 Z`;
}

function touchesPortrait(alpha: ImageData, photo: DOMRect, x: number, y: number) {
  if (x < 0 || y < 0 || x >= photo.width || y >= photo.height) return false;

  // Match the portrait's CSS object-fit: contain and object-position: center bottom.
  const scale = Math.min(photo.width / alpha.width, photo.height / alpha.height) * portraitZoom;
  const left = (photo.width - alpha.width * scale) / 2;
  const top = photo.height - alpha.height * scale;
  const px = Math.floor((x - left) / scale);
  const py = Math.floor((y - top) / scale);

  return px >= 0 && py >= 0 && px < alpha.width && py < alpha.height &&
    alpha.data[(py * alpha.width + px) * 4 + 3] > 48;
}

export function Hero() {
  const { theme } = useTheme();
  const hero = useRef<HTMLElement>(null);
  const portrait = useRef<HTMLButtonElement>(null);
  const aperture = useRef<SVGPathElement>(null);
  const heroBrush = useRef<SVGSVGElement>(null);
  const brushStroke = useRef<SVGPathElement>(null);
  const header = useRef<HTMLElement | null>(null);
  const inversionFilter = useId();
  const frame = useRef(0);
  const lastTime = useRef(0);
  const position = useRef({ x: 0, y: 0, radius: 0 });
  const target = useRef({ x: 0, y: 0, radius: 0 });
  const offset = useRef({ x: 0, y: 0 });
  const silhouette = useRef<ImageData | null>(null);
  const painting = useRef(false);
  const trail = useRef<BrushSample[]>([]);
  const lastStamp = useRef<BrushSample | null>(null);

  useEffect(() => {
    silhouette.current = null;
    frame.current = 0;
    lastTime.current = 0;
    position.current.radius = 0;
    target.current.radius = 0;
    painting.current = false;
    trail.current = [];
    lastStamp.current = null;
    brushStroke.current?.setAttribute('d', 'M 0 0');
    const bar = document.querySelector<HTMLElement>('.sticky-header');
    header.current = bar;
    bar?.addEventListener('pointermove', moveLens);
    bar?.addEventListener('pointerleave', leaveLens);
    bar?.addEventListener('pointercancel', closeLens);
    window.addEventListener('scroll', closeLens, { passive: true });
    const image = portrait.current?.querySelector<HTMLImageElement>('.portrait-base img');

    function readSilhouette() {
      if (!image?.naturalWidth) return;
      const canvas = document.createElement('canvas');
      canvas.width = 192;
      canvas.height = Math.round(192 * image.naturalHeight / image.naturalWidth);
      const context = canvas.getContext('2d');
      if (!context) return;
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      silhouette.current = context.getImageData(0, 0, canvas.width, canvas.height);
    }

    readSilhouette();
    image?.addEventListener('load', readSilhouette);
    return () => {
      image?.removeEventListener('load', readSilhouette);
      bar?.removeEventListener('pointermove', moveLens);
      bar?.removeEventListener('pointerleave', leaveLens);
      bar?.removeEventListener('pointercancel', closeLens);
      window.removeEventListener('scroll', closeLens);
      window.cancelAnimationFrame(frame.current);
    };
  }, [theme]);

  function animate(time: number) {
    const delta = lastTime.current ? Math.min(time - lastTime.current, 48) : 16;
    lastTime.current = time;
    const current = position.current;
    const goal = target.current;
    const follow = 1 - Math.exp(-delta / 58);
    const resize = 1 - Math.exp(-delta / 90);
    current.x += (goal.x - current.x) * follow;
    current.y += (goal.y - current.y) * follow;
    current.radius += (goal.radius - current.radius) * resize;
    const unsettled = Math.abs(current.x - goal.x) + Math.abs(current.y - goal.y) +
      Math.abs(current.radius - goal.radius) > .35;
    if (!unsettled) Object.assign(current, goal);

    const { x, y, radius } = current;
    if (painting.current && radius > 8) {
      const previous = lastStamp.current;
      const distance = previous ? Math.hypot(x - previous.x, y - previous.y) : 0;
      if (!previous || distance >= brushSpacing) {
        const count = Math.min(10, Math.max(1, Math.ceil(distance / brushSpacing)));
        for (let index = 1; index <= count; index++) {
          const fraction = index / count;
          trail.current.push({
            x: previous ? previous.x + (x - previous.x) * fraction : x,
            y: previous ? previous.y + (y - previous.y) * fraction : y,
            radius: radius * .75,
            time,
          });
        }
        lastStamp.current = { x, y, radius, time };
      }
    } else {
      lastStamp.current = null;
    }

    trail.current = trail.current.filter((sample) => time - sample.time < brushLife).slice(-brushLimit);
    const { x: photoX, y: photoY } = offset.current;
    const marks = trail.current.flatMap((sample) => {
      const remaining = 1 - (time - sample.time) / brushLife;
      const size = sample.radius * remaining ** 1.22;
      return size > .6 ? [{ x: sample.x, y: sample.y, size }] : [];
    });
    if (radius > .6) marks.push({ x, y, size: radius * .74 });
    const pathAt = (left: number, top: number) => marks
      .map((mark) => brushStamp(mark.x - left, mark.y - top, mark.size)).join(' ') || 'M 0 0';

    aperture.current?.setAttribute('d', pathAt(photoX, photoY));
    const heroBounds = hero.current?.getBoundingClientRect();
    if (heroBounds && brushStroke.current) {
      const bottom = Math.max(0, heroBounds.bottom);
      const stop = Math.max(0, window.innerHeight - bottom);
      brushStroke.current.ownerSVGElement?.style.setProperty('--brush-bottom', `${stop}px`);
      brushStroke.current.setAttribute('d', pathAt(-heroBounds.left, -heroBounds.top));
    }

    const running = unsettled || trail.current.length > 0;
    frame.current = running ? window.requestAnimationFrame(animate) : 0;
    if (!running) lastTime.current = 0;
  }

  function schedule() {
    if (!frame.current) frame.current = window.requestAnimationFrame(animate);
  }

  function closeLens() {
    painting.current = false;
    target.current.radius = 0;
    if (position.current.radius || frame.current) schedule();
  }

  function leaveLens(event: PointerEvent) {
    const next = event.relatedTarget;
    if (next instanceof Node && (hero.current?.contains(next) || header.current?.contains(next))) return;
    closeLens();
  }

  function moveLens(event: PointerEvent) {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const hovered = event.target instanceof Element ? event.target : null;
    if (hovered?.closest('a, button:not(.intro-photo), .intro-profiles')) {
      closeLens();
      return;
    }

    const photo = portrait.current?.getBoundingClientRect();
    const heroBounds = hero.current?.getBoundingClientRect();
    if (!photo || !heroBounds) return;
    if (heroBounds.bottom <= (header.current?.getBoundingClientRect().bottom ?? 0)) {
      closeLens();
      return;
    }
    const { left, top } = heroBounds;
    const x = event.clientX - left;
    const y = event.clientY - top;
    offset.current = { x: photo.left - left, y: photo.top - top };
    if (position.current.radius === 0) Object.assign(position.current, { x, y });
    const alpha = silhouette.current;
    const overPortrait = alpha && touchesPortrait(alpha, photo, event.clientX - photo.left, event.clientY - photo.top);
    painting.current = true;
    const radius = overPortrait ? Math.min(82, photo.width * .23) : Math.min(40, photo.width * .12);
    target.current = { x, y, radius };
    schedule();
  }

  return (
    <section
      className="intro"
      ref={hero}
      aria-labelledby="intro-title"
      onPointerMove={(event) => moveLens(event.nativeEvent)}
      onPointerLeave={(event) => leaveLens(event.nativeEvent)}
      onPointerCancel={closeLens}
    >
      {createPortal(
        <svg className="intro-inversion" aria-hidden="true" focusable="false">
          <defs>
            <filter id={inversionFilter} x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>
          <path ref={brushStroke} d="M 0 0" fill="white" filter={`url(#${inversionFilter})`} />
        </svg>,
        document.body,
      )}
      <div className="intro-layout wrap">
        <h1 id="intro-title">Claiverty <em>Rodrigues</em></h1>
        <div className="intro-art">
          <HeroPortrait key={theme} portrait={portrait} aperture={aperture} />
        </div>
        <div className="intro-copy">
          <p className="intro-role">{t.role}</p>
          <p className="intro-description">{t.intro}</p>
          <div className="intro-actions">
            <a className="intro-action header-glass" href="#contato">
              {lang === 'pt' ? 'Entrar em contato' : 'Get in touch'}
            </a>
            <a className="intro-action intro-action-secondary header-glass" href="#projetos">
              {t.explore} <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="intro-profiles mono">
            <span><MapPin size={16} aria-hidden="true" />{t.location}</span>
            {profileLinks.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href}>
                <Icon size={16} aria-hidden="true" />
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
