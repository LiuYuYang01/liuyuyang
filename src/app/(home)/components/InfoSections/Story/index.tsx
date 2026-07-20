'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const KEYWORDS = ['热爱', '全局', '全栈', '架构师'] as const;

const PARAGRAPHS = [
  {
    lead: '01',
    body: (
      <>
        对于很多人来说写代码是一件 <em>痛苦不堪</em> 的事情，
        <br className="hidden md:block" />
        而我不一样，这正是我的 <em>爱好</em>。
      </>
    ),
  },
  {
    lead: '02',
    body: (
      <>
        所谓：
        <strong>&ldquo;不谋全局者，不足谋一域&rdquo;</strong>
        <br className="hidden md:block" />
        只专注一个领域，是无法做出一个完整的项目。
      </>
    ),
  },
  {
    lead: '03',
    body: (
      <>
        如果只会前端，做出来的项目是 <em>没有灵魂</em> 的项目；
        <br className="hidden md:block" />
        只会后端，连界面都看不到又能有什么意义。
      </>
    ),
  },
  {
    lead: '04',
    body: (
      <>
        我想具备的是能够 <em>一个人完成整个项目研发</em> 的能力，
        <br className="hidden md:block" />
        因此，我踏入了 <strong>全栈工程师</strong> 的探索之路。
      </>
    ),
  },
] as const;

const STEP_COUNT = PARAGRAPHS.length;

export function Story() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const parasRef = useRef<(HTMLParagraphElement | null)[]>([]);
  const keywordsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const watermarkRef = useRef<HTMLParagraphElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const pinRef = useRef<ScrollTrigger | null>(null);

  const highlight = hovered ?? active;

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setReduceMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const paras = parasRef.current.filter(Boolean) as HTMLParagraphElement[];

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(paras, { autoAlpha: 1, y: 0 });
        return;
      }

      gsap.set(paras, { autoAlpha: 0, y: 28 });
      gsap.set(paras[0], { autoAlpha: 1, y: 0 });

      // 每一页对应约一屏滚动距离，滚完四页后自动松手继续往下
      const st = ScrollTrigger.create({
        id: 'story-pin',
        trigger: section,
        start: 'top top',
        end: () => `+=${Math.round(window.innerHeight * STEP_COUNT)}`,
        pin: true,
        scrub: 0.2,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        snap: {
          snapTo: (progress) => Math.round(progress * (STEP_COUNT - 1)) / (STEP_COUNT - 1),
          duration: 0.35,
          delay: 0.02,
          ease: 'power2.out',
        },
        onUpdate: (self) => {
          const index = Math.min(STEP_COUNT - 1, Math.round(self.progress * (STEP_COUNT - 1)));
          setActive((prev) => (prev === index ? prev : index));
          if (progressRef.current) {
            gsap.set(progressRef.current, { scaleY: self.progress });
          }
        },
      });

      pinRef.current = st;
    }, section);

    return () => {
      pinRef.current = null;
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (reduceMotion) return;

    const paras = parasRef.current.filter(Boolean) as HTMLParagraphElement[];
    const keywords = keywordsRef.current.filter(Boolean) as HTMLButtonElement[];
    const watermark = watermarkRef.current;
    const isLg = window.matchMedia('(min-width: 1024px)').matches;

    paras.forEach((para, index) => {
      const on = index === highlight;
      gsap.to(para, {
        autoAlpha: on ? 1 : 0,
        y: on ? 0 : 28,
        duration: 0.45,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    });

    keywords.forEach((kw, index) => {
      const on = index === highlight;
      gsap.to(kw, {
        x: on && isLg ? -18 : 0,
        scale: on ? 1.1 : 0.92,
        opacity: on ? 1 : 0.3,
        duration: 0.4,
        ease: 'power3.out',
        overwrite: 'auto',
      });
      kw.classList.toggle('story-keyword--active', on);
    });

    if (watermark) {
      watermark.textContent = KEYWORDS[highlight];
      gsap.fromTo(
        watermark,
        { autoAlpha: 0, y: 20, scale: 0.96 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: 'power3.out', overwrite: true },
      );
    }
  }, [highlight, reduceMotion]);

  const goToStep = (index: number) => {
    setActive(index);
    const st = pinRef.current ?? ScrollTrigger.getById('story-pin');
    if (!st) return;
    const progress = index / (STEP_COUNT - 1);
    const top = st.start + (st.end - st.start) * progress;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="story"
      data-section
      className="relative flex min-h-[100svh] items-center overflow-hidden px-4 py-20 md:px-8 md:py-24"
    >
      <div className="pointer-events-none absolute -left-1/4 top-0 h-[70%] w-[80%] bg-[radial-gradient(ellipse_at_center,rgba(215,163,91,0.16),transparent_62%)]" />
      <div className="pointer-events-none absolute -right-1/4 bottom-0 h-[55%] w-[70%] bg-[radial-gradient(ellipse_at_center,rgba(83,157,253,0.12),transparent_65%)]" />

      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[10%] z-0 -translate-x-1/2 select-none md:top-[6%]"
      >
        <p
          ref={watermarkRef}
          className="whitespace-nowrap font-black leading-none tracking-[-0.08em] text-[28vw] text-white/[0.04] md:text-[20vw]"
        >
          {KEYWORDS[0]}
        </p>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 xl:gap-16">
          <div
            className={
              reduceMotion
                ? 'relative space-y-12'
                : 'relative min-h-[220px] md:min-h-[280px] lg:min-h-[320px]'
            }
          >
            {!reduceMotion ? (
              <span
                aria-hidden
                className="pointer-events-none absolute bottom-2 left-0 top-2 hidden w-px overflow-hidden bg-white/10 md:block"
              >
                <span
                  ref={progressRef}
                  className="absolute inset-x-0 top-0 h-full origin-top scale-y-0 bg-[linear-gradient(180deg,#d7a35b,rgba(83,157,253,0.8))]"
                />
              </span>
            ) : null}

            {PARAGRAPHS.map((item, index) => (
              <p
                key={item.lead}
                ref={(el) => {
                  parasRef.current[index] = el;
                }}
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => goToStep(index)}
                className={`story-para max-w-3xl cursor-pointer pl-0 text-[clamp(1.4rem,2.7vw,2.4rem)] font-light leading-[1.4] tracking-[-0.02em] text-white/85 md:pl-8 ${
                  reduceMotion ? 'relative' : 'absolute inset-x-0 top-0'
                }`}
              >
                <span
                  aria-hidden
                  className="mb-4 block font-mono text-[11px] font-semibold tracking-[0.28em] text-[#d7a35b]"
                >
                  {item.lead} / {String(STEP_COUNT).padStart(2, '0')}
                </span>
                {item.body}
              </p>
            ))}
          </div>

          <div className="flex flex-wrap items-end gap-x-5 gap-y-1 lg:flex-col lg:items-start lg:gap-1">
            {KEYWORDS.map((word, index) => (
              <button
                key={word}
                type="button"
                ref={(el) => {
                  keywordsRef.current[index] = el;
                }}
                onClick={() => goToStep(index)}
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
                aria-pressed={highlight === index}
                className="story-keyword origin-left cursor-pointer border-0 bg-transparent p-0 text-left font-light italic leading-[0.92] tracking-[-0.05em]"
              >
                {word}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-10 text-[11px] uppercase tracking-[0.24em] text-white/35 md:mt-14">
          滚动翻页 · {active + 1}/{STEP_COUNT} · {KEYWORDS[active]}
        </p>
      </div>
    </section>
  );
}
