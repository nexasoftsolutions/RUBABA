import { useLayoutEffect } from 'react';

// Scrolls to the section whose id equals `slug`, below the sticky header and section nav.
// App.jsx resets scroll to the top in its own layout effect, which runs after this
// one. Queuing a microtask lets us scroll after that reset but before the browser
// paints, so App.jsx does not need to know about these pages.
export function useScrollToSlug(slug) {
  useLayoutEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      const section = slug ? document.getElementById(slug) : null;
      const root = document.documentElement;
      const previous = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      if (!section) {
        window.scrollTo(0, 0);
      } else {
        const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 0;
        const subNavHeight = document.querySelector('[data-section-nav]')?.getBoundingClientRect().height ?? 0;
        const top = section.getBoundingClientRect().top + window.scrollY - headerHeight - subNavHeight;
        window.scrollTo(0, Math.max(0, top));
      }
      root.style.scrollBehavior = previous;
    });
    return () => {
      cancelled = true;
    };
  }, [slug]);
}
