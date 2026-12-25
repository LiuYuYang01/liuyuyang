import { ReactNode, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function Motion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(root);

    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.set('[data-hero-word]', { yPercent: 120, scaleY: 0.55, rotateX: 18, transformOrigin: '50% 100%', autoAlpha: 0 });
      gsap.set('[data-hero-meta], [data-hero-visual]', { y: 44, autoAlpha: 0, filter: 'blur(16px)' });
      gsap.set('[data-orbit-avatar]', { scale: 0.86, rotate: -4, autoAlpha: 0, filter: 'blur(10px)' });
      gsap.set('[data-orbit-tag]', { y: 34, scale: 0.92, autoAlpha: 0, filter: 'blur(8px)' });
      // 清掉 HMR / 旧动画残留的裁切样式，避免文字被切一半
      gsap.set('[data-reveal], [data-section-title]', { clearProps: 'clipPath,filter' });

      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .to('[data-hero-word]', { yPercent: 0, scaleY: 1, rotateX: 0, autoAlpha: 1, duration: 1.1, stagger: 0.12 })
        .to('[data-hero-meta], [data-hero-visual]', { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 0.95, stagger: 0.1, clearProps: 'filter' }, '-=0.72')
        .to('[data-orbit-avatar]', { scale: 1, rotate: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 0.95, clearProps: 'filter' }, '-=0.65')
        // 入场结束后必须清掉内联 filter，否则父级的 filter 会让子元素 backdrop-filter 取不到背景，磨砂效果失效
        .to('[data-orbit-tag]', { y: 0, scale: 1, autoAlpha: 1, filter: 'blur(0px)', duration: 0.9, stagger: 0.09, clearProps: 'filter' }, '-=0.55');

      root.querySelectorAll<HTMLElement>('[data-section]').forEach((section) => {
        // 不用 clip-path / blur：二者都会裁切中文字形溢出的墨水区域
        section.querySelectorAll<HTMLElement>('[data-section-title], [data-reveal], [data-reveal-group]').forEach((element) => {
          const isGroup = element.hasAttribute('data-reveal-group');
          gsap.from(isGroup ? element.children : element, {
            y: element.hasAttribute('data-section-title') ? 32 : 22,
            opacity: 0.32,
            duration: 0.72,
            stagger: isGroup ? 0.12 : 0,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: element, start: 'top 92%', once: true },
          });
        });

        section.querySelectorAll<HTMLElement>('[data-parallax]').forEach((image) => {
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
    });

    media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const visual = root.querySelector<HTMLElement>('[data-hero-visual]');
      const light = visual?.querySelector<HTMLElement>('[data-hero-light]');
      if (!visual || !light) return;

      const x = gsap.quickTo(light, 'x', { duration: 0.45, ease: 'power2.out' });
      const y = gsap.quickTo(light, 'y', { duration: 0.45, ease: 'power2.out' });
      const move = (event: PointerEvent) => {
        const bounds = visual.getBoundingClientRect();
        x((event.clientX - bounds.left - bounds.width / 2) * 0.18);
        y((event.clientY - bounds.top - bounds.height / 2) * 0.18);
      };
      const reset = () => { x(0); y(0); };

      visual.addEventListener('pointermove', move);
      visual.addEventListener('pointerleave', reset);
      return () => {
        visual.removeEventListener('pointermove', move);
        visual.removeEventListener('pointerleave', reset);
      };
    });

    const resize = new ResizeObserver(() => ScrollTrigger.refresh(true));
    resize.observe(root);

    return () => {
      resize.disconnect();
      media.revert();
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
