import { useEffect, useId, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { lang } from '../lib/site';
import { useTheme } from '../lib/theme';
import './hero-portrait.css';

export const portraitZoom = 1.22;

type HeroPortraitProps = {
  portrait: RefObject<HTMLButtonElement | null>;
  aperture: RefObject<SVGPathElement | null>;
};

function CostumeCutouts() {
  return (
    <svg className="portrait-cutouts" viewBox="0 0 236 420" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <path d="M80 253 70 237 68 216 71 195 68 179 76 159 80 145 95 128 115 117 135 111 151 115 160 120 153 128 134 131 113 140 96 162 87 206 89 242Z" />
      <path d="M8 414 13 393 20 373 24 350 32 328 35 311 48 294 66 282 74 270 88 272 82 293 62 317 48 361 37 398 26 419Z" />
    </svg>
  );
}

export function HeroPortrait({ portrait, aperture }: HeroPortraitProps) {
  const id = useId();
  const { theme } = useTheme();
  const baseImage = theme === 'dark' ? '/claiverty-aranha.png' : '/claiverty.png';
  const revealImage = theme === 'dark' ? '/claiverty.png' : '/claiverty-aranha.png';
  const [revealed, setRevealed] = useState(false);

  const source = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const image = source.current;
    const layer = canvas.current;
    if (!image || !layer) return;
    const context = layer.getContext('2d');
    if (!context) return;

    function paint() {
      if (!image || !layer || !context || !image.naturalWidth) return;
      const { clientWidth: width, clientHeight: height } = layer;
      if (!width || !height) return;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 3);
      layer.width = Math.round(width * pixelRatio);
      layer.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.imageSmoothingQuality = 'high';
      const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight) * portraitZoom;
      const drawWidth = image.naturalWidth * scale;
      const drawHeight = image.naturalHeight * scale;
      context.drawImage(image, (width - drawWidth) / 2, height - drawHeight, drawWidth, drawHeight);
      layer.dataset.ready = 'true';
    }

    const observer = new ResizeObserver(paint);
    observer.observe(layer);
    image.addEventListener('load', paint);
    paint();
    return () => {
      observer.disconnect();
      image.removeEventListener('load', paint);
    };
  }, []);

  return (
    <button
      ref={portrait}
      type="button"
      className="intro-photo"
      style={{
        '--portrait-zoom': portraitZoom,
        '--portrait-base-mask': `url("#${id}-base")`,
        '--portrait-reveal-mask': `url("#${id}-reveal")`,
      } as CSSProperties}
      aria-label={lang === 'pt' ? 'Alternar retrato' : 'Switch portrait'}
      aria-pressed={revealed}
      onClick={(event) => {
        const pointerType = 'pointerType' in event.nativeEvent ? event.nativeEvent.pointerType : undefined;
        if (event.detail === 0 || pointerType === 'touch' || window.matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) {
          setRevealed((value) => !value);
        }
      }}
    >
      <svg className="portrait-mask-defs" width="100%" height="100%" aria-hidden="true" focusable="false">
        <defs>
          <path id={`${id}-aperture`} ref={aperture} d="M 0 0" />
          <filter id={`${id}-feather`} x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <mask id={`${id}-base`} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
            <rect width="100%" height="100%" fill="white" />
            <use href={`#${id}-aperture`} fill="black" filter={`url(#${id}-feather)`} />
          </mask>
          <mask id={`${id}-reveal`} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
            <use href={`#${id}-aperture`} fill="white" filter={`url(#${id}-feather)`} />
          </mask>
        </defs>
      </svg>
      <span className="portrait-images" aria-hidden="true">
        <span className="portrait-base">
          {theme === 'dark' && <CostumeCutouts />}
          <img src={baseImage} alt="" draggable="false" fetchPriority="high" />
        </span>
        <span className="portrait-reveal">
          {theme === 'light' && <CostumeCutouts />}
          <canvas ref={canvas} className="portrait-canvas" />
          <img ref={source} src={revealImage} alt="" draggable="false" />
        </span>
      </span>
    </button>
  );
}
