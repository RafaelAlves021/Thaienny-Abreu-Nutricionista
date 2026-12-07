(() => {
  'use strict';

  const { gsap, ScrollTrigger } = window;
  if (!gsap || !ScrollTrigger || !('IntersectionObserver' in window)) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from('.hero-intro, .hero h1, .hero-lead, .hero-actions', {
      opacity: .62, y: 12, duration: .62, stagger: .07, ease: 'power2.out', clearProps: 'transform,opacity'
    });
    gsap.from('.hero-orbit', {
      opacity: .55, clipPath: 'inset(0 0 7% 0)', duration: .95,
      ease: 'power2.out', clearProps: 'opacity,clipPath'
    });
    gsap.to('.hero-orbit', {
      y: 19, rotate: 3, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .7 }
    });

    const context = gsap.context(() => {});
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        context.add(() => gsap.from(target, {
          y: 14, opacity: .72, duration: .55, ease: 'power2.out', clearProps: 'transform,opacity'
        }));
      });
    }, { threshold: .13 });
    document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));

    const stats = [...document.querySelectorAll('[data-count]')];
    const completed = new Map(stats.map(element => [element, element.textContent]));
    const counters = new IntersectionObserver(entries => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        counters.unobserve(target);
        const value = Number(completed.get(target).replace(',', '.'));
        if (!Number.isFinite(value)) return;
        const state = { value: value * .68 };
        const format = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: Number(target.dataset.fraction ?? 0), maximumFractionDigits: Number(target.dataset.fraction ?? 0) });
        context.add(() => gsap.to(state, {
          value, duration: .55,
          onUpdate: () => { target.textContent = format.format(state.value); },
          onComplete: () => { target.textContent = completed.get(target); }
        }));
      });
    }, { threshold: .7 });
    stats.forEach(stat => counters.observe(stat));

    return () => {
      observer.disconnect();
      counters.disconnect();
      context.revert();
      completed.forEach((value, element) => { element.textContent = value; });
    };
  });
})();
