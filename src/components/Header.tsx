import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { home, lang, otherLang, otherUrl, project, t } from '../lib/site';
import { useTheme } from '../lib/theme';
import { saveLanguageScroll, restoreLanguageScroll } from '../lib/language-scroll';
import './header.css';

const links = [
  { href: `${home}#sobre`, hash: '#sobre', label: t.about },
  { href: `${home}#experiencia`, hash: '#experiencia', label: t.experience },
  { href: `${home}#projetos`, hash: '#projetos', label: t.work },
  { href: '#contato', hash: '#contato', label: t.contact },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const themeLabel = lang === 'pt' ? 'Trocar tema' : 'Switch theme';
  const themeHint = theme === 'dark'
    ? (lang === 'pt' ? 'Voltar' : 'Back')
    : (lang === 'pt' ? 'Aranhaverso' : 'Spider-Verse');
  const initialSection = project ? '#projetos' : '';
  const [active, setActive] = useState(initialSection);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [dotX, setDotX] = useState(0);
  const navigationLabel = lang === 'pt' ? 'Navegação principal' : 'Main navigation';

  useLayoutEffect(restoreLanguageScroll, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const root = document.documentElement;
    const sections = links.flatMap(({ hash }) => {
      const element = document.getElementById(hash.slice(1));
      return element ? [{ hash, element }] : [];
    });
    let frame = 0;

    function syncSection() {
      frame = 0;
      const activationLine = (header?.getBoundingClientRect().bottom ?? 0) + 24;
      let current = initialSection;
      for (const { hash, element } of sections) {
        if (element.getBoundingClientRect().top <= activationLine) current = hash;
      }

      const isAtBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 2;
      if (isAtBottom) current = '#contato';
      setActive(current);
    }

    function scheduleSync() {
      if (!frame) frame = window.requestAnimationFrame(syncSection);
    }

    function syncLayout() {
      if (!header) return;
      root.style.setProperty('--altura-header', `${header.offsetHeight}px`);
      scheduleSync();
    }

    const observer = new ResizeObserver(syncLayout);
    observer.observe(header);
    sections.forEach(({ element }) => observer.observe(element));
    syncLayout();
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', syncLayout);
    window.addEventListener('hashchange', scheduleSync);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      root.style.removeProperty('--altura-header');
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', syncLayout);
      window.removeEventListener('hashchange', scheduleSync);
    };
  }, [initialSection]);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector<HTMLElement>('a[aria-current="location"]');
    if (!nav || !link) return;

    const positionDot = () => setDotX(link.offsetLeft + link.offsetWidth / 2);
    positionDot();
    const observer = new ResizeObserver(positionDot);
    observer.observe(nav);
    nav.querySelectorAll('a').forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [active]);

  return (
    <header className="sticky-header" ref={headerRef}>
      <div className="site-header wrap">
      <a className="brand" href={home}>Claiverty<span aria-hidden="true">.</span></a>
      <nav className="header-links header-glass" ref={navRef} aria-label={navigationLabel}>
        <span
          className="header-section-marker"
          aria-hidden="true"
          data-visible={Boolean(active)}
          style={{ transform: `translateX(${dotX}px)` }}
        >
          {active && <span key={active} />}
        </span>
        {links.map((link) => (
          <a key={link.hash} href={link.href} aria-current={active === link.hash ? 'location' : undefined}>
            {link.label}
          </a>
        ))}
      </nav>
      <div className="header-tools">
        <a
          className="header-language header-glass"
          href={otherUrl}
          onClick={(event) => {
            if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
              saveLanguageScroll(event.currentTarget.href);
            }
          }}
          hrefLang={otherLang === 'pt' ? 'pt-BR' : 'en'}
          aria-label={lang === 'pt' ? 'Mudar idioma para inglês' : 'Switch language to Brazilian Portuguese'}
        >
          <span aria-hidden="true" data-active={lang === 'pt'}>BR</span>
          <span aria-hidden="true">/</span>
          <span aria-hidden="true" data-active={lang === 'en'}>EN</span>
        </a>
        <button
          type="button"
          className="header-theme header-glass"
          aria-label={themeLabel}
          aria-pressed={theme === 'dark'}
          onClick={toggleTheme}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
            <path d="M10 9 7 6 7 3m3 8-5-2-2-4m7 8H5l-3 3m8-1-4 3v3M14 9l3-3V3m-3 8 5-2 2-4m-7 8h5l3 3m-8-1 4 3v3"
              stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="12" cy="13.4" rx="2.8" ry="4" fill="currentColor" />
            <circle cx="12" cy="8.8" r="1.65" fill="currentColor" />
          </svg>
          <span className="header-theme-hint header-glass" aria-hidden="true">{themeHint}</span>
        </button>
      </div>
      </div>
    </header>
  );
}
