(() => {
  'use strict';

  const config = window.ThaiConfig;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (config) {
    document.querySelectorAll('[data-config]').forEach(element => {
      const value = config[element.dataset.config];
      if (value != null) element.textContent = value;
    });
    document.querySelectorAll('[data-href]').forEach(link => {
      const href = config[link.dataset.href];
      if (href) link.href = href;
    });
    document.querySelectorAll('[data-crn]').forEach(element => {
      if (!config.crn) return;
      element.textContent = config.crn;
      element.hidden = false;
    });
  }

  document.querySelectorAll('[data-year]').forEach(element => {
    element.textContent = new Date().getFullYear();
  });

  const header = document.querySelector('.site-header');
  const nav = document.querySelector('.site-nav');
  const toggle = document.querySelector('.menu-toggle');
  const progress = document.querySelector('.reading-progress');
  const desktop = window.matchMedia('(min-width: 941px)');

  if (header && nav && toggle) {
    const menuLabel = toggle.querySelector('.visually-hidden');
    const setMenu = (open, returnFocus = false) => {
      header.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      menuLabel.textContent = open ? 'Fechar menu' : 'Abrir menu';
      if (returnFocus) toggle.focus();
    };

    header.classList.add('enhanced');
    toggle.hidden = desktop.matches;
    toggle.addEventListener('click', () => {
      setMenu(toggle.getAttribute('aria-expanded') === 'false');
    });
    desktop.addEventListener('change', event => {
      toggle.hidden = event.matches;
      setMenu(false);
    });
    header.addEventListener('keydown', event => {
      if (event.key === 'Escape' && header.classList.contains('menu-open')) setMenu(false, true);
    });
    document.addEventListener('click', event => {
      if (!header.contains(event.target)) setMenu(false);
    });
    nav.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link) return;
      const target = document.getElementById(link.hash.slice(1));
      if (header.classList.contains('menu-open') && target) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
      setMenu(false);
    });
  }

  if (progress && nav) {
    const links = [...nav.querySelectorAll('a[href^="#"]')];
    const sections = links.map(link => document.getElementById(link.hash.slice(1)))
      .filter(Boolean).sort((a, b) => a.offsetTop - b.offsetTop);
    let current;
    let scheduled = false;

    const updateScroll = () => {
      scheduled = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
      header.classList.toggle('scrolled', y > 18);
      const active = sections.findLast(section => section.getBoundingClientRect().top < window.innerHeight * .31);
      if (!active || current === active.id) return;
      current = active.id;
      links.forEach(link => {
        if (link.hash === '#' + current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };

    const requestUpdate = () => {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(updateScroll);
    };

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    updateScroll();
  }

  document.querySelectorAll('[data-carousel]').forEach(carousel => {
    const track = carousel.querySelector('.review-track');
    const slides = [...track.children];
    const controls = carousel.querySelector('.carousel-controls');
    const count = carousel.querySelector('[data-carousel-count]');
    let index = 0;
    let target = null;

    function goTo(position) {
      target = (position + slides.length) % slides.length;
      track.scrollTo({ left: target * track.clientWidth, behavior: motion.matches ? 'instant' : 'smooth' });
    }

    controls.querySelectorAll('[data-step]').forEach(button => {
      button.addEventListener('click', () => goTo((target ?? index) + Number(button.dataset.step)));
    });
    track.addEventListener('keydown', event => {
      const delta = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!delta) return;
      event.preventDefault();
      goTo((target ?? index) + delta);
    });
    track.addEventListener('scroll', () => {
      index = Math.min(slides.length - 1, Math.round(track.scrollLeft / track.clientWidth));
      if (Math.abs(track.scrollLeft - index * track.clientWidth) < 2) {
        count.textContent = (index + 1) + ' / ' + slides.length;
        if (target === index) target = null;
      }
    }, { passive: true });
    track.addEventListener('pointerdown', () => { target = null; });
    controls.hidden = false;
  });

  const mapButton = document.querySelector('[data-map]');
  const map = document.getElementById('mapa');
  if (mapButton && map && config) {
    mapButton.hidden = false;
    mapButton.addEventListener('click', () => {
      const show = map.hidden;
      map.hidden = !show;
      mapButton.setAttribute('aria-expanded', String(show));
      mapButton.textContent = show ? 'Ocultar mapa' : 'Carregar mapa aqui';
      if (!show || map.firstElementChild) return;
      const frame = document.createElement('iframe');
      frame.title = 'Mapa da localização cadastrada';
      frame.referrerPolicy = 'no-referrer';
      frame.src = 'https://maps.google.com/maps?output=embed&q=' + encodeURIComponent(config.mapsQuery);
      map.append(frame);
    });
  }
})();
