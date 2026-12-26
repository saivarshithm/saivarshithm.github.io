import type { gsap as GSAPType } from 'gsap';

declare global {
  interface Window {
    __motionReady?: boolean;
    __navReady?: boolean;
    __transitionsReady?: boolean;
    __motionCleanup?: () => void;
  }
}

type GSAP = typeof GSAPType;

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const navThemes: Record<string, { ink: string; surface: string }> = {
  blue: { ink: '#F5F5F2', surface: '#2454FF' },
  dark: { ink: '#F5F5F2', surface: '#101010' },
  light: { ink: '#101010', surface: '#F5F5F2' },
};

let gsapInstance: GSAP | null = null;

async function loadGsap(): Promise<GSAP | null> {
  if (gsapInstance) return gsapInstance;
  try {
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]);
    gsap.registerPlugin(ScrollTrigger);
    gsapInstance = gsap;
    return gsap;
  } catch {
    return null;
  }
}

/* --------------------------------------------------------------------------
   Navigation: theme adaptation, active state, hide on downward scroll, menu
   -------------------------------------------------------------------------- */
function initNavigation() {
  if (window.__navReady) return;
  window.__navReady = true;

  const nav = document.querySelector<HTMLElement>('#site-nav');
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-mobile-menu]');
  const menuLabel = document.querySelector<HTMLElement>('[data-menu-label]');
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));

  const setMenu = (open: boolean) => {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.setAttribute('data-open', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    if (menuLabel) menuLabel.textContent = open ? 'Close' : 'Menu';
    document.body.style.overflow = open ? 'hidden' : '';
    document.querySelector('main')?.toggleAttribute('inert', open);
    document.querySelector('.nav-mark')?.toggleAttribute('inert', open);
    if (nav) nav.dataset.hidden = 'false';
    if (open) {
      window.setTimeout(() => {
        if (toggle.getAttribute('aria-expanded') === 'true') {
          menu.querySelector<HTMLAnchorElement>('[data-menu-link]')?.focus();
        }
      }, 60);
    }
  };

  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    setMenu(open);
  });

  menu?.querySelectorAll<HTMLAnchorElement>('[data-menu-link]').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });

  // Show the section currently under the navigation bar.
  const sections = document.querySelectorAll<HTMLElement>('[data-nav-theme]');
  const themeObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || !nav) continue;
        const el = entry.target as HTMLElement;
        const theme = el.dataset.navTheme ?? 'blue';
        const colors = navThemes[theme] ?? navThemes.blue;
        nav.style.setProperty('--nav-ink', colors.ink);
        nav.style.setProperty('--nav-surface', colors.surface);
        const sectionId = el.dataset.section;
        links.forEach((link) => {
          const active = link.dataset.navLink === sectionId && window.location.pathname === '/';
          if (active) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      }
    },
    { rootMargin: '-32px 0px -78% 0px', threshold: 0 },
  );
  sections.forEach((section) => themeObserver.observe(section));

  // Re-observe sections after Astro page swaps.
  document.addEventListener('astro:after-swap', () => {
    themeObserver.disconnect();
    document.querySelectorAll<HTMLElement>('[data-nav-theme]').forEach((section) => {
      themeObserver.observe(section);
    });
    if (window.location.pathname !== '/' && nav) {
      nav.style.setProperty('--nav-ink', '#F5F5F2');
      nav.style.setProperty('--nav-surface', '#101010');
      links.forEach((link) => {
        if (link.getAttribute('href')?.startsWith('/projects/')) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }
    setMenu(false);
  });

  let lastY = window.scrollY;
  let scheduled = false;
  const onScroll = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const delta = y - lastY;
      if (nav) {
        nav.dataset.scrolled = String(y > 40);
        if (toggle?.getAttribute('aria-expanded') !== 'true') {
          nav.dataset.hidden = String(delta > 4 && y > 140);
        }
      }
      lastY = y;
      scheduled = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* --------------------------------------------------------------------------
   Projects browser: index drives the media stage
   -------------------------------------------------------------------------- */
function initProjectBrowser() {
  const rows = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-project-row]'));
  const layers = Array.from(document.querySelectorAll<HTMLElement>('[data-stage-layer]'));
  const captions = Array.from(document.querySelectorAll<HTMLElement>('[data-stage-caption]'));
  if (!rows.length) return;

  const activate = (index: number) => {
    rows.forEach((row, i) => {
      if (i === index) row.dataset.active = 'true';
      else delete row.dataset.active;
    });
    layers.forEach((layer, i) => {
      if (i === index) layer.dataset.current = 'true';
      else delete layer.dataset.current;
    });
    captions.forEach((caption, i) => {
      caption.hidden = i !== index;
    });
  };

  rows.forEach((row, index) => {
    row.addEventListener('pointerenter', () => {
      if (finePointer) activate(index);
    });
    row.addEventListener('focus', () => activate(index));
  });
}

/* --------------------------------------------------------------------------
   Curtain transition for same-origin page navigation
   -------------------------------------------------------------------------- */
function initTransitions() {
  if (reducedMotion || window.__transitionsReady) return;
  window.__transitionsReady = true;

  const panels = () => Array.from(document.querySelectorAll<HTMLElement>('.page-curtain-panel'));
  let busy = false;

  const curtainIn = async (gsap: GSAP) => {
    if (busy) return;
    busy = true;
    const els = panels();
    gsap.set(els, { transformOrigin: 'bottom', scaleY: 0 });
    await new Promise<void>((resolve) => {
      gsap.to(els, {
        scaleY: 1,
        duration: 0.48,
        stagger: 0.035,
        ease: 'power4.inOut',
        onComplete: resolve,
      });
    });
  };

  const curtainOut = async (gsap: GSAP) => {
    const els = panels();
    gsap.set(els, { transformOrigin: 'top' });
    await new Promise<void>((resolve) => {
      gsap.to(els, {
        scaleY: 0,
        duration: 0.6,
        stagger: 0.035,
        ease: 'power4.inOut',
        onComplete: () => {
          busy = false;
          resolve();
        },
      });
    });
  };

  document.addEventListener('astro:before-preparation', (rawEvent) => {
    const event = rawEvent as Event & {
      from: URL;
      to: URL;
      loader: () => Promise<void>;
    };
    if (event.from.pathname === event.to.pathname || !gsapInstance) return;
    const originalLoader = event.loader;
    event.loader = async () => {
      await Promise.all([originalLoader(), curtainIn(gsapInstance!)]);
    };
  });

  document.addEventListener('astro:after-swap', () => {
    if (gsapInstance && busy) void curtainOut(gsapInstance);
  });
}

/* --------------------------------------------------------------------------
   Scroll & entrance motion
   -------------------------------------------------------------------------- */
async function setupMotion() {
  initNavigation();
  initProjectBrowser();
  initTransitions();

  document.documentElement.dataset.motion = 'ready';
  if (reducedMotion) {
    window.__motionReady = true;
    document.documentElement.removeAttribute('data-motion');
    return;
  }

  const gsap = await loadGsap();
  if (!gsap) {
    document.documentElement.removeAttribute('data-motion');
    return;
  }
  window.__motionReady = true;

  const context = gsap.context(() => {
    const hero = document.querySelector<HTMLElement>('#hero');
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

    // Hero entrance plays immediately; below-fold elements respond to scroll.
    revealElements.forEach((el) => {
      const stagger = Number(el.dataset.revealStagger ?? 0.06);
      const inners = Array.from(el.querySelectorAll<HTMLElement>('.reveal-inner'));
      const fadeTarget = el.querySelector<HTMLElement>('.reveal-fade');
      const targets = el.dataset.reveal === 'fade' ? (fadeTarget ? [fadeTarget] : []) : inners;
      if (!targets.length) return;

      const insideHero = Boolean(hero?.contains(el));
      const scrub = !insideHero && el.dataset.revealScrub === 'true';
      const isFade = el.dataset.reveal === 'fade';
      // `y: 0` clears the pixel value GSAP parses from the CSS translateY(110%) fallback.
      const fromProps = isFade ? { opacity: 0, y: 28 } : { y: 0, yPercent: 110 };
      const toProps = isFade ? { opacity: 1, y: 0 } : { y: 0, yPercent: 0 };

      if (insideHero) {
        gsap.fromTo(targets, fromProps, {
          ...toProps,
          duration: 0.8,
          stagger,
          ease: 'power3.out',
          delay: el.classList.contains('hero-title') ? 0.05 : 0.12,
          overwrite: 'auto',
        });
      } else if (scrub) {
        gsap.fromTo(targets, fromProps, {
          ...toProps,
          stagger,
          ease: 'none',
          immediateRender: true,
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            end: 'bottom 55%',
            scrub: 0.4,
          },
        });
      } else {
        gsap.fromTo(targets, fromProps, {
          ...toProps,
          duration: 0.8,
          stagger,
          ease: 'power3.out',
          immediateRender: true,
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      }
    });

    // Subtle image parallax on capable pointers.
    if (finePointer) {
      document.querySelectorAll<HTMLElement>('[data-parallax] img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });

      // Pointer micro-parallax on hero typography, plus coordinate readout.
      const parallaxTarget = document.querySelector<HTMLElement>('[data-hero-parallax]');
      const readout = document.querySelector<HTMLElement>('[data-hero-readout]');
      if (hero && (parallaxTarget || readout)) {
        let frame = 0;
        let px = 0;
        let py = 0;

        hero.addEventListener('pointermove', (event) => {
          const rect = hero.getBoundingClientRect();
          px = (event.clientX - rect.left) / rect.width;
          py = (event.clientY - rect.top) / rect.height;
          if (frame) return;
          frame = requestAnimationFrame(() => {
            if (parallaxTarget) {
              gsap.to(parallaxTarget, {
                x: (px - 0.5) * 14,
                y: (py - 0.5) * 10,
                duration: 0.7,
                ease: 'power2.out',
                overwrite: 'auto',
              });
            }
            if (readout) {
              readout.textContent = `${(px * 100).toFixed(2).padStart(5, '0')} / ${(py * 100).toFixed(2).padStart(5, '0')}`;
            }
            frame = 0;
          });
        });
      }
    }
  });

  window.__motionCleanup = () => context.revert();
}

let initPromise: Promise<void> | null = null;
function initMotion(): Promise<void> {
  if (!initPromise) initPromise = setupMotion();
  return initPromise;
}

// Clean up ScrollTriggers before Astro swaps the document body.
document.addEventListener('astro:before-swap', () => {
  window.__motionCleanup?.();
  window.__motionCleanup = undefined;
  initPromise = null;
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => void initMotion(), { once: true });
} else {
  void initMotion();
}

document.addEventListener('astro:page-load', () => void initMotion());
