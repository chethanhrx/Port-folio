import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './newspaperIntro';

gsap.registerPlugin(ScrollTrigger);

export function initSectionScrollReveals(root: HTMLElement): gsap.Context {
  return gsap.context(() => {
    if (prefersReducedMotion()) return;

    const reveals = gsap.utils.toArray<HTMLElement>('[data-scroll-reveal]');

    reveals.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });
  }, root);
}
