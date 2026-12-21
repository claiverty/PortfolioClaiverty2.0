const storageKey = 'claiverty.language-scroll';
const anchorSelector = 'main > section, main > article, .journey-entry, .project, .case > *, footer';

type ScrollPosition = {
  destination: string;
  anchorIndex: number;
  offset: number;
  scrollY: number;
  savedAt: number;
};

function readingLine() {
  return document.querySelector('.sticky-header')?.getBoundingClientRect().bottom ?? 0;
}

export function saveLanguageScroll(destination: string) {
  const anchors = Array.from(document.querySelectorAll<HTMLElement>(anchorSelector));
  const line = readingLine();
  const anchorIndex = window.scrollY === 0
    ? -1
    : anchors.reduce((last, anchor, index) => anchor.getBoundingClientRect().top <= line + 1 ? index : last, -1);
  const position: ScrollPosition = {
    destination: new URL(destination, window.location.href).pathname,
    anchorIndex,
    offset: anchorIndex < 0 ? 0 : anchors[anchorIndex].getBoundingClientRect().top - line,
    scrollY: window.scrollY,
    savedAt: Date.now(),
  };

  try {
    window.sessionStorage.setItem(storageKey, JSON.stringify(position));
  } catch {
    // The language switch remains available when session storage is disabled.
  }
}

export function restoreLanguageScroll() {
  let position: ScrollPosition;
  try {
    const saved = window.sessionStorage.getItem(storageKey);
    if (!saved) return;
    window.sessionStorage.removeItem(storageKey);
    position = JSON.parse(saved) as ScrollPosition;
  } catch {
    return;
  }

  if (position.destination !== window.location.pathname || Date.now() - position.savedAt > 60_000) return;

  const restore = () => {
    const anchor = document.querySelectorAll<HTMLElement>(anchorSelector)[position.anchorIndex];
    const top = anchor
      ? window.scrollY + anchor.getBoundingClientRect().top - readingLine() - position.offset
      : position.scrollY;
    window.scrollTo({ top, behavior: 'instant' });
  };

  restore();

  // Reapply after font loading, which can change the height of translated content.
  // Stop as soon as the visitor interacts with the page.
  let cancelled = false;
  const events = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
  const cancel = () => {
    cancelled = true;
    events.forEach((event) => window.removeEventListener(event, cancel));
  };

  events.forEach((event) => window.addEventListener(event, cancel, { passive: true }));
  void document.fonts.ready.then(() => {
    if (!cancelled) restore();
    cancel();
  });

  return cancel;
}
