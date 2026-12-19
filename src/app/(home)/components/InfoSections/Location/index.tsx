'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HiOutlineMapPin } from 'react-icons/hi2';

const COORDS = {
  lat: '29.8683° N',
  lng: '121.5440° E',
} as const;

export function Location() {
  const sectionRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const backdrop = backdropRef.current;
    const map = mapRef.current;
    const pin = pinRef.current;
    if (!section || !backdrop || !map || !pin) return;

    const earth = section.closest('[data-earth-to-location]')?.querySelector('[data-earth-stage]');
    const video = earth?.querySelector('[data-earth-video]');
    const radar = pin.querySelector('.location-radar');
    const media = gsap.matchMedia(section);

    if (earth && video && radar) {
      media.add('(min-width: 64rem) and (prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'top top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .to(earth, { y: () => window.innerHeight, duration: 1 }, 0)
          .to(video, { scale: 1.7, transformOrigin: '62% 44%', ease: 'power2.inOut', duration: 0.85 }, 0)
          .fromTo(backdrop, { clipPath: 'circle(0% at 62% 44%)' }, { clipPath: 'circle(100% at 62% 44%)', ease: 'power2.inOut', duration: 0.47 }, 0.33)
          .fromTo(map, { scale: 1.28 }, { scale: 1, ease: 'power2.out', duration: 0.64 }, 0.33)
          .fromTo(pin, { autoAlpha: 0, y: -72, scale: 0.65 }, { autoAlpha: 1, y: 0, scale: 1, ease: 'power2.out', duration: 0.34 }, 0.63)
          .from(radar, { opacity: 0, duration: 0.18 }, 0.82)
          .to(earth, { autoAlpha: 0, duration: 0.2 }, 0.8);
      });
    }

    media.add('(width < 64rem) and (prefers-reduced-motion: no-preference)', () => {
      gsap
        .timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: { trigger: section, start: 'top 80%', once: true },
        })
        .from(backdrop, { opacity: 0.35, duration: 0.48 })
        .from(pin, { autoAlpha: 0, y: -24, duration: 0.45 }, 0.17);
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="location"
      data-section
      className="relative z-20 min-h-[100svh] overflow-hidden"
    >
      <div ref={backdropRef} className="absolute inset-0 overflow-hidden bg-[#050608]">
        <div ref={mapRef} className="absolute -top-[14%] -right-[22%] -bottom-[6%] -left-[6%] md:-top-[18%] md:-right-[30%]">
          <iframe
            title="宁波地图"
            tabIndex={-1}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.openstreetmap.org/export/embed.html?bbox=121.144%2C29.6433%2C121.944%2C30.0933&amp;layer=mapnik"
            className="location-map h-full w-full border-0 grayscale-[0.7] brightness-[0.55] contrast-[1.2] saturate-[0.35]"
          />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,8,0.82)_0%,rgba(5,6,8,0.35)_38%,rgba(5,6,8,0.55)_68%,rgba(5,6,8,0.94)_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_22%,rgba(5,6,8,0.72)_100%)]" />
        <div className="pointer-events-none absolute -left-1/4 top-0 h-[55%] w-[70%] bg-[radial-gradient(ellipse_at_center,rgba(159,232,208,0.14),transparent_65%)]" />
        <div className="pointer-events-none absolute -right-1/5 bottom-1/4 h-[45%] w-[55%] bg-[radial-gradient(ellipse_at_center,rgba(215,163,91,0.12),transparent_68%)]" />

        <p
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[10%] -translate-x-1/2 select-none whitespace-nowrap font-black leading-none tracking-[-0.08em] text-[22vw] text-white/[0.05] md:top-[6%] md:text-[16vw]"
        >
          NINGBO
        </p>
      </div>

      <div
        ref={pinRef}
        className="pointer-events-none absolute left-[58%] top-[46%] z-[2] -translate-x-1/2 -translate-y-1/2 md:left-[62%] md:top-[44%]"
      >
        <div className="location-radar absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="location-ring location-ring--1 absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#9fe8d0]/50 md:h-40 md:w-40" />
          <span className="location-ring location-ring--2 absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#9fe8d0]/40 md:h-40 md:w-40" />
          <span className="location-ring location-ring--3 absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d7a35b]/35 md:h-40 md:w-40" />
        </div>
        <span className="location-pin-core relative flex h-11 w-11 items-center justify-center rounded-full bg-[#9fe8d0] text-[#050608] md:h-12 md:w-12">
          <HiOutlineMapPin className="h-6 w-6" aria-hidden />
        </span>
        <span className="absolute top-full left-1/2 mt-2 -translate-x-1/2 rounded-full bg-[#050608]/90 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.16em] whitespace-nowrap text-white uppercase backdrop-blur-sm">
          Ningbo · 宁波
        </span>
      </div>

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-4 pb-10 pt-28 md:px-8 md:pb-14">
        <div className="mx-auto w-full max-w-7xl">
          <h2
            data-section-title
            className="max-w-5xl text-balance text-5xl font-black leading-[1.05] tracking-[-0.06em] text-white md:text-7xl lg:text-[6.5rem]"
          >
            目前我在{' '}
            <em className="font-normal not-italic text-[#9fe8d0]">浙江</em>{' '}
            <em className="font-normal not-italic text-[#d7a35b]">宁波</em>
            <br />
            从事前端开发
          </h2>

          <div
            data-reveal
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/12 pt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-white/45 md:mt-12 md:gap-x-12"
          >
            <span>
              LAT <strong className="ml-2 font-semibold text-[#9fe8d0]">{COORDS.lat}</strong>
            </span>
            <span>
              LNG <strong className="ml-2 font-semibold text-[#d7a35b]">{COORDS.lng}</strong>
            </span>
            <span className="text-white/55">East China · Frontend</span>
          </div>
        </div>
      </div>
    </section>
  );
}
