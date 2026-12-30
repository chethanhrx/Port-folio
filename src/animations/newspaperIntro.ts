import gsap from 'gsap';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function animateNewspaperIntro(container: HTMLElement): gsap.Context {
  return gsap.context(() => {
    if (prefersReducedMotion()) return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(
      '[data-intro="broadsheet"]',
      {
        opacity: 0,
        y: 22,
        rotateX: 2.5,
        scale: 0.99,
      },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        scale: 1,
        duration: 0.52,
        clearProps: 'transform',
      }
    )
      .fromTo(
        '[data-intro="masthead"]',
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.35 },
        '-=0.35'
      )
      .fromTo(
        '[data-intro="hero-text"]',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.38, stagger: 0.04 },
        '-=0.25'
      )
      .fromTo(
        '[data-intro="wanted"]',
        { opacity: 0, y: 16, rotate: -1.6, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          rotate: 0,
          scale: 1,
          duration: 0.45,
          ease: 'back.out(1.2)',
          clearProps: 'transform',
        },
        '-=0.3'
      )
      .fromTo(
        '[data-intro="projects-sheet"]',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.42, clearProps: 'transform' },
        '-=0.32'
      );
  }, container);
}
