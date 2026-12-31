/**
 * Interacciones ligeras del sitio (sin frameworks en el cliente):
 *  - menú móvil (<details>) accesible
 *  - memoria de idioma preferido
 *  - animaciones de entrada con IntersectionObserver
 */
export function initSite(): void {
  const doc = document.documentElement;
  doc.classList.remove('no-js');

  // ── Menú móvil ────────────────────────────────────────────────────────────
  const menus = Array.from(
    document.querySelectorAll<HTMLDetailsElement>('.mobile-menu'),
  );

  if (menus.length) {
    document.addEventListener('click', (event) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      for (const menu of menus) {
        if (menu.open && !menu.contains(target)) menu.open = false;
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      for (const menu of menus) {
        if (menu.open) {
          menu.open = false;
          menu.querySelector('summary')?.focus();
        }
      }
    });

    for (const menu of menus) {
      menu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          menu.open = false;
        });
      });
    }
  }

  // ── Preferencia de idioma ─────────────────────────────────────────────────
  document
    .querySelectorAll<HTMLAnchorElement>('[data-set-lang]')
    .forEach((el) => {
      el.addEventListener('click', () => {
        const value = el.dataset.setLang;
        if (value === 'es' || value === 'en') {
          try {
            window.localStorage.setItem('cg_lang', value);
          } catch {
            /* almacenamiento no disponible */
          }
        }
      });
    });

  // ── Animaciones de entrada ────────────────────────────────────────────────
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // La animación SMIL del cerebro (funny_brain.svg) se pausa si el usuario
  // prefiere movimiento reducido.
  if (reduced) {
    const brain = document.querySelector<SVGSVGElement>('.hero-brain');
    if (brain && typeof brain.pauseAnimations === 'function') {
      brain.pauseAnimations();
    }
  }

  const targets = Array.from(
    document.querySelectorAll<HTMLElement>('[data-reveal]'),
  );

  if (!reduced && 'IntersectionObserver' in window && targets.length) {
    doc.classList.add('has-reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
    );

    targets.forEach((el) => observer.observe(el));
  }
}
