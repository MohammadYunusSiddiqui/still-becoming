// ============================================================================
// src/scripts/interactions.js
// Pure Vanilla JavaScript for UI interactions:
// - Sticky navigation scrolled elevation
// - Active chapter highlight via IntersectionObserver
// - Accessible mobile chapter drawer
// - Optional copy-email button (active once email is set in profile.js)
// ============================================================================

import { setSmoothScrollPaused } from './smoothScroll.js';

export function initInteractions() {
  initNavElevation();
  initActiveChapterNav();
  initMobileDrawer();
  initCopyEmail();
}

function initNavElevation() {
  const nav = document.querySelector('[data-story-nav]');
  if (!nav) return;

  const update = () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 18);
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
}

function initActiveChapterNav() {
  const links = Array.from(document.querySelectorAll('[data-nav-link]'));
  if (links.length === 0) return;

  const sections = links
    .map((link) => document.getElementById(link.dataset.navLink))
    .filter(Boolean);

  if (sections.length === 0) return;

  const setActive = (id) => {
    links.forEach((link) => {
      const isMatch = link.dataset.navLink === id;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    {
      rootMargin: '-32% 0px -55% 0px',
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function initMobileDrawer() {
  const drawer = document.querySelector('[data-drawer]');
  const openBtn = document.querySelector('[data-drawer-open]');
  const closeTargets = document.querySelectorAll('[data-drawer-close], [data-drawer-link]');

  if (!drawer || !openBtn) return;

  const setOpen = (isOpen) => {
    drawer.classList.toggle('is-open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));
    openBtn.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
    setSmoothScrollPaused(isOpen);
  };

  openBtn.addEventListener('click', () => setOpen(true));
  closeTargets.forEach((el) => {
    el.addEventListener('click', () => setOpen(false));
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
      openBtn.focus();
    }
  });
}

function initCopyEmail() {
  const buttons = document.querySelectorAll('[data-copy-email]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.copyEmail;
      if (!email || !navigator.clipboard) return;

      try {
        await navigator.clipboard.writeText(email);
        const original = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(() => {
          btn.textContent = original;
        }, 1800);
      } catch {
        btn.textContent = 'Select & copy';
      }
    });
  });
}
