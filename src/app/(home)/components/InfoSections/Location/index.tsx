'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HiOutlineMapPin } from 'react-icons/hi2';

const COORDS = {
  lat: '29.8683° N',
  lng: '121.5440° E',
} as const;
const MAP_CENTER = '64% 42%';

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
          .to(video, { scale: 1.7, transformOrigin: MAP_CENTER, ease: 'power2.inOut', duration: 0.85 }, 0)
          .fromTo(backdrop, { clipPath: `circle(0% at ${MAP_CENTER})` }, { clipPath: `circle(100% at ${MAP_CENTER})`, ease: 'power2.inOut', duration: 0.47 }, 0.33)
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
      className="relative z-20 overflow-hidden"
    >
      <div ref={backdropRef} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0b1113]">
        <div ref={mapRef} className="absolute inset-0" style={{ transformOrigin: MAP_CENTER }}>
          <Image
            src="/ningbo-map.webp"
            alt=""
            fill
            unoptimized
            className="object-cover"
            style={{ objectPosition: MAP_CENTER }}
          />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_64%_42%,rgba(159,232,208,0.06),transparent_45%),linear-gradient(180deg,#050608_0%,transparent_28%,transparent_44%,#050608_100%)]" />
        <div className="absolute inset-0 bg-linear-to-r from-[#050608]/70 via-[#050608]/15 to-transparent" />
      </div>

      <div
        ref={pinRef}
        className="pointer-events-none absolute top-[42%] left-[64%] z-[2] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="location-radar absolute top-1/2 left-1/2">
          <span className="location-ring absolute top-0 left-0 h-20 w-20 rounded-full border border-[#9fe8d0]/35 md:h-24 md:w-24" />
          <span className="location-ring location-ring--2 absolute top-0 left-0 h-20 w-20 rounded-full border border-[#9fe8d0]/35 md:h-24 md:w-24" />
        </div>
        <span className="location-pin-core relative flex h-9 w-9 items-center justify-center rounded-full border border-[#9fe8d0]/75 bg-[#102321] text-[#b7ffe8] md:h-10 md:w-10">
          <HiOutlineMapPin className="h-5 w-5" aria-hidden />
        </span>
        <span className="absolute top-full left-1/2 mt-3 -translate-x-1/2 whitespace-nowrap rounded-sm bg-[#0b1113]/90 px-2 py-1 font-mono text-[11px] tracking-[0.16em] text-[#b7ffe8] uppercase">
          Ningbo · 宁波
        </span>
      </div>

      <div className="relative z-10 flex min-h-[max(36rem,100svh)] flex-col justify-end px-5 pt-28 pb-9 md:px-8 md:pb-12">
        <div className="mx-auto w-full max-w-7xl">
          <h2
            data-section-title
            className="max-w-5xl text-[clamp(2.125rem,9.2vw,3.65rem)] leading-[1.1] font-black tracking-[-0.055em] text-white md:text-[clamp(3.65rem,6.4vw,6.25rem)]"
          >
            目前我在{' '}
            <em className="font-normal not-italic text-[#9fe8d0]">浙江</em>{' '}
            <em className="font-normal not-italic text-[#d7a35b]">宁波</em>
            <br />
            从事前端开发
          </h2>

          <div
            data-reveal
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/12 pt-4 font-mono text-[11px] tracking-[0.16em] text-white/55 uppercase md:mt-10 md:gap-x-10 md:pt-5"
          >
            <span>
              LAT <strong className="ml-2 font-semibold text-[#9fe8d0]">{COORDS.lat}</strong>
            </span>
            <span>
              LNG <strong className="ml-2 font-semibold text-[#d7a35b]">{COORDS.lng}</strong>
            </span>
            <span className="text-white/55">East China · Frontend</span>
            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" className="cursor-pointer tracking-normal text-white/60 normal-case hover:underline sm:ml-auto">
              © OpenStreetMap contributors
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
