'use client';

import { ReactNode, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function HomePageMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reduceMotion) {
        gsap.set('[data-hero-word], [data-reveal], [data-section-title], [data-orbit-tag], [data-orbit-avatar]', { autoAlpha: 1, y: 0, scaleY: 1, clipPath: 'inset(0% 0% 0% 0%)' });
        return;
      }

      gsap.set('[data-hero-word]', { yPercent: 120, scaleY: 0.55, rotateX: 18, transformOrigin: '50% 100%', autoAlpha: 0 });
      gsap.set('[data-hero-meta], [data-hero-visual]', { y: 44, autoAlpha: 0, filter: 'blur(16px)' });
      gsap.set('[data-orbit-avatar]', { scale: 0.86, rotate: -4, autoAlpha: 0, filter: 'blur(10px)' });
      gsap.set('[data-orbit-tag]', { y: 34, scale: 0.92, autoAlpha: 0, filter: 'blur(8px)' });

      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .to('[data-hero-word]', { yPercent: 0, scaleY: 1, rotateX: 0, autoAlpha: 1, duration: 1.1, stagger: 0.12 })
        .to('[data-hero-meta], [data-hero-visual]', { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 0.95, stagger: 0.1 }, '-=0.72')
        .to('[data-orbit-avatar]', { scale: 1, rotate: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 0.95 }, '-=0.65')
        .to('[data-orbit-tag]', { y: 0, scale: 1, autoAlpha: 1, filter: 'blur(0px)', duration: 0.9, stagger: 0.09 }, '-=0.55');

      gsap.utils.toArray<HTMLElement>('[data-section]').forEach((section) => {
        const title = section.querySelectorAll('[data-section-title]');
        const reveals = section.querySelectorAll('[data-reveal]');
        const images = section.querySelectorAll('[data-parallax]');

        gsap.fromTo(
          title,
          { xPercent: -18, y: 84, scaleX: 1.18, autoAlpha: 0, clipPath: 'inset(0% 100% 0% 0%)' },
          {
            xPercent: 0,
            y: 0,
            scaleX: 1,
            autoAlpha: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.45,
            ease: 'power4.out',
            scrollTrigger: { trigger: section, start: 'top 74%' },
          },
        );

        gsap.fromTo(
          reveals,
          { y: 72, autoAlpha: 0, clipPath: 'inset(18% 0% 0% 0%)', filter: 'blur(12px)' },
          {
            y: 0,
            autoAlpha: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            filter: 'blur(0px)',
            duration: 1.05,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: section, start: 'top 68%' },
          },
        );

        images.forEach((image) => {
          gsap.fromTo(
            image,
            { yPercent: -7, scale: 1.08 },
            {
              yPercent: 7,
              scale: 1.02,
              ease: 'none',
              scrollTrigger: { trigger: image, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
            },
          );
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
