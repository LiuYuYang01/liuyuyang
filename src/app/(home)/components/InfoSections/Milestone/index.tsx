'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';

import PhotoPreview, { type PhotoItem } from '@/components/PhotoPreview';
import type { Milestone as MilestoneType } from '@/types/milestone';

import './milestone.scss';

const SIDE_PAD = 400;
const CARD_SP = 560;
const CARD_W = 300;
const WAVE_AMP = 60;
const CONN_GAP = 45;
const WAVE_PERIOD = 1120;
const CARD_H_ESTIMATE = 260;
const COMET_TAIL = 150;

const WK = (2 * Math.PI) / WAVE_PERIOD;
const WPHI = Math.PI / 2 - WK * SIDE_PAD;

const rootClass =
  "milestone-page relative h-[100svh] w-full overflow-hidden bg-[#06060f] font-['Noto_Serif_SC',serif] text-[#e8e4dc] selection:bg-[rgba(232,160,48,0.3)] selection:text-white";

const orbClass = 'pointer-events-none absolute z-1 rounded-full opacity-20 blur-[80px]';
const starsClass = 'stars pointer-events-none absolute left-0 top-0 z-1 size-px will-change-transform';
const timelineDotClass = 'timeline-dot absolute z-20 opacity-0';
const glassCardClass =
  'glass-card absolute z-25 w-[300px] overflow-hidden rounded-[18px] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.075),rgba(255,255,255,0.026))] opacity-0 shadow-[0_4px_24px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-3xl backdrop-saturate-[1.25] will-change-transform transition-[transform,box-shadow] duration-700 ease-out hover:!-translate-y-[7px] hover:!scale-[1.018] hover:shadow-[0_24px_70px_rgba(0,0,0,0.45),0_0_48px_rgba(232,160,48,0.12),inset_0_1px_0_rgba(255,255,255,0.1)]';

function formatEventDate(value: number) {
  return new Date(value).toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\//g, '.');
}

function extractYear(value: number) {
  return String(new Date(value).getFullYear());
}

interface MilestoneProps {
  milestones: MilestoneType[];
}

interface LayoutItem {
  event: MilestoneType;
  index: number;
  x: number;
  waveY: number;
  isAbove: boolean;
  cardTop: number;
  connTop: number;
  connHeight: number;
}

function buildWavePath(totalW: number, centerY: number, offsetY = 0) {
  const pts = Math.ceil(totalW / 12);
  let d = '';
  for (let i = 0; i <= pts; i++) {
    const x = (totalW / pts) * i;
    const y = centerY + WAVE_AMP * Math.sin(WK * x + WPHI) + offsetY;
    d += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return d;
}

function buildStarsShadow(count = 100, opacity = 0.25, w = 1200, h = 800) {
  const shadows: string[] = [];
  for (let i = 0; i < count; i++) {
    const ox = Math.round(Math.random() * w);
    const oy = Math.round(Math.random() * h);
    const op = (Math.random() * opacity + 0.05).toFixed(2);
    shadows.push(`${ox}px ${oy}px 1px rgba(255,255,255,${op})`);
  }
  return shadows.join(',');
}

export function Milestone({ milestones }: MilestoneProps) {
  const rootRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);
  const starsNearRef = useRef<HTMLDivElement>(null);
  const auroraRef = useRef<HTMLDivElement>(null);
  const traceRef = useRef<SVGPathElement>(null);
  const tailRef = useRef<SVGPathElement>(null);
  const tailGradientRef = useRef<SVGLinearGradientElement>(null);
  const cometRef = useRef<SVGGElement>(null);
  const introPlayedRef = useRef(false);
  const skipIntroRef = useRef<(() => void) | null>(null);
  const userNavigatedRef = useRef(false);
  const [viewportH, setViewportH] = useState(800);
  const [hintHidden, setHintHidden] = useState(false);
  const [starsShadow, setStarsShadow] = useState('');
  const [starsNearShadow, setStarsNearShadow] = useState('');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0 });

  const events = useMemo(() => [...milestones].sort((a, b) => a.eventDate - b.eventDate || a.id - b.id), [milestones]);
  const previewPhotos = useMemo<PhotoItem[]>(
    () => events.filter((event) => event.image).map((event) => ({ id: `${event.id}`, url: event.image!, alt: event.title })),
    [events],
  );

  const openPreview = useCallback(
    (id: number) => {
      const index = previewPhotos.findIndex((photo) => photo.id === `${id}`);
      if (index < 0) return;
      setPreviewIndex(index);
      setPreviewOpen(true);
    },
    [previewPhotos],
  );

  const centerY = Math.max(viewportH, 600) / 2;
  const totalW = events.length > 0 ? SIDE_PAD * 2 + CARD_SP * (events.length - 1) : 1200;
  const wavePath = useMemo(() => buildWavePath(totalW, centerY), [totalW, centerY]);
  const waveEchoPath = useMemo(() => buildWavePath(totalW, centerY, 3), [totalW, centerY]);
  const lastEventX = totalW - SIDE_PAD;
  const cometPath = useMemo(() => buildWavePath(lastEventX, centerY), [lastEventX, centerY]);

  const layoutItems = useMemo<LayoutItem[]>(() => {
    const waveY = (x: number) => centerY + WAVE_AMP * Math.sin(WK * x + WPHI);

    return events.map((event, index) => {
      const x = SIDE_PAD + CARD_SP * index;
      const dy = waveY(x);
      const isAbove = index % 2 === 0;

      let cardTop: number;
      let connTop: number;
      let connHeight: number;

      if (isAbove) {
        cardTop = dy - CONN_GAP - CARD_H_ESTIMATE;
        connTop = cardTop + CARD_H_ESTIMATE;
        connHeight = CONN_GAP;
      } else {
        cardTop = dy + CONN_GAP;
        connTop = dy;
        connHeight = CONN_GAP;
      }

      return { event, index, x, waveY: dy, isAbove, cardTop, connTop, connHeight };
    });
  }, [events, centerY]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const syncSize = () => {
      const h = Math.max(root.clientHeight, 600);
      const w = Math.max(root.clientWidth, 1200);
      setViewportH(h);
      setStarsShadow(buildStarsShadow(100, 0.25, w, h));
      setStarsNearShadow(buildStarsShadow(45, 0.45, w, h));
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(root);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.65) {
          setIsActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.65 },
    );
    io.observe(root);

    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const sc = scrollRef.current;
    const trace = traceRef.current;
    const tail = tailRef.current;
    const gradient = tailGradientRef.current;
    const comet = cometRef.current;
    if (!isActive || !root || !sc || !trace || !tail || !gradient || !comet) return;

    const nodes = sc.querySelectorAll<HTMLElement>('.milestone-event');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reached = 0;
    let flight: gsap.core.Tween | undefined;

    const revealThrough = (x: number) => {
      while (reached < nodes.length && x + 1 >= SIDE_PAD + CARD_SP * reached) {
        nodes[reached].setAttribute('data-arrived', '');
        reached += 1;
      }
    };

    const finish = (skipped: boolean) => {
      flight?.kill();
      motion.removeEventListener('change', skip);
      if (skipped) root.setAttribute('data-intro-skipped', '');
      else root.setAttribute('data-comet-landed', '');
      revealThrough(Infinity);
      trace.style.strokeDashoffset = '0';
      trace.style.opacity = '1';
      tail.style.opacity = '0';
      comet.style.opacity = '0';
      introPlayedRef.current = true;
      skipIntroRef.current = null;
    };
    const skip = () => finish(true);

    if (introPlayedRef.current || motion.matches || userNavigatedRef.current || sc.scrollLeft > 0) {
      finish(true);
      return;
    }

    introPlayedRef.current = true;
    const length = trace.getTotalLength();
    trace.style.strokeDasharray = String(length);
    trace.style.strokeDashoffset = String(length);
    trace.style.opacity = '1';
    tail.style.strokeDasharray = `${COMET_TAIL} ${length}`;
    tail.style.strokeDashoffset = String(COMET_TAIL);
    tail.style.opacity = '1';
    comet.style.opacity = '1';

    const progress = { distance: 0 };
    const update = () => {
      const point = trace.getPointAtLength(progress.distance);
      trace.style.strokeDashoffset = String(length - progress.distance);
      tail.style.strokeDashoffset = String(COMET_TAIL - progress.distance);
      gradient.setAttribute('x1', String(point.x - COMET_TAIL));
      gradient.setAttribute('x2', String(point.x));
      comet.setAttribute('transform', `translate(${point.x} ${point.y})`);
      sc.scrollLeft = Math.max(0, point.x - sc.clientWidth * 0.48);
      revealThrough(point.x);
    };

    skipIntroRef.current = skip;
    motion.addEventListener('change', skip);
    update();
    flight = gsap.to(progress, {
      distance: length,
      duration: Math.min(8.5, 2 + events.length * 0.65),
      ease: 'sine.inOut',
      onUpdate: update,
      onComplete: () => finish(false),
    });

    return () => {
      flight?.kill();
      motion.removeEventListener('change', skip);
      skipIntroRef.current = null;
    };
  }, [isActive, events]);

  useEffect(() => {
    if (!previewOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [previewOpen]);

  const onScroll = useCallback(() => {
    const sc = scrollRef.current;
    if (!sc) return;
    const sl = sc.scrollLeft;
    if (starsRef.current) {
      starsRef.current.style.transform = `translateX(${-sl * 0.05}px)`;
    }
    if (starsNearRef.current) {
      starsNearRef.current.style.transform = `translateX(${-sl * 0.16}px)`;
    }
    if (auroraRef.current) {
      auroraRef.current.style.transform = `translate3d(${-sl * 0.08}px,0,0) rotate(-8deg)`;
    }
    if (!hintHidden && userNavigatedRef.current && sl > 60) {
      setHintHidden(true);
    }
  }, [hintHidden]);

  useEffect(() => {
    const sc = scrollRef.current;
    if (!sc) return;

    const takeControl = () => {
      userNavigatedRef.current = true;
      skipIntroRef.current?.();
    };
    const onMouseDown = (e: MouseEvent) => {
      dragState.current = { isDown: true, startX: e.pageX, scrollLeft: sc.scrollLeft };
      sc.classList.add('is-dragging');
    };
    const onMouseUp = () => {
      dragState.current.isDown = false;
      sc.classList.remove('is-dragging');
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!dragState.current.isDown) return;
      e.preventDefault();
      sc.scrollLeft = dragState.current.scrollLeft - (e.pageX - dragState.current.startX) * 1.5;
    };
    const onWheel = (e: WheelEvent) => {
      const delta = e.deltaY || e.deltaX;
      if (!delta) return;
      takeControl();

      const maxScroll = sc.scrollWidth - sc.clientWidth;
      const atStart = sc.scrollLeft <= 0;
      const atEnd = sc.scrollLeft >= maxScroll - 1;

      // 滚到两端时放行页面纵向滚动
      if ((atStart && delta < 0) || (atEnd && delta > 0)) return;

      e.preventDefault();
      sc.scrollLeft += delta * 1.5;
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (previewOpen) return;
      const root = rootRef.current;
      if (!root) return;
      const rect = root.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.65 && rect.bottom > window.innerHeight * 0.35;
      if (!inView) return;

      if (e.key === 'ArrowRight') {
        takeControl();
        e.preventDefault();
        sc.scrollLeft += 300;
      }
      if (e.key === 'ArrowLeft') {
        takeControl();
        e.preventDefault();
        sc.scrollLeft -= 300;
      }
    };

    sc.addEventListener('mousedown', onMouseDown);
    sc.addEventListener('pointerdown', takeControl);
    sc.addEventListener('focusin', takeControl);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);
    sc.addEventListener('wheel', onWheel, { passive: false });
    sc.addEventListener('scroll', onScroll);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      sc.removeEventListener('mousedown', onMouseDown);
      sc.removeEventListener('pointerdown', takeControl);
      sc.removeEventListener('focusin', takeControl);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
      sc.removeEventListener('wheel', onWheel);
      sc.removeEventListener('scroll', onScroll);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [onScroll, previewOpen]);

  return (
    <section ref={rootRef} id="milestone" data-section className={`${rootClass}${isActive ? ' is-active' : ''}`}>
      <div className="bg-mesh absolute inset-0 z-0" />
      <div className={`${orbClass} orb-1 left-[-100px] top-[-80px] size-[350px] bg-[rgba(100,50,200,0.5)]`} />
      <div className={`${orbClass} orb-2 bottom-[-60px] right-[-40px] size-[280px] bg-[rgba(30,70,180,0.4)]`} />
      <div className={`${orbClass} orb-3 left-[55%] top-[35%] size-[200px] bg-[rgba(200,120,40,0.25)]`} />
      <div ref={starsRef} className={starsClass} style={{ boxShadow: starsShadow }} />
      <div ref={starsNearRef} className={`${starsClass} stars-near z-4 opacity-70 drop-shadow-[0_0_6px_rgba(232,160,48,0.45)]`} style={{ boxShadow: starsNearShadow }} />
      <div ref={auroraRef} className="aurora-ribbon pointer-events-none absolute left-[-12vw] top-[18%] z-2 h-[42%] w-[135%] rotate-[-8deg] opacity-30 blur-3xl will-change-transform" />
      <div className="pointer-events-none absolute inset-0 z-2 bg-[radial-gradient(ellipse_at_50%_50%,transparent_35%,rgba(0,0,0,0.45)_100%)]" />
      <div className="grain pointer-events-none absolute inset-0 z-3 bg-size-[200px] bg-repeat opacity-[0.03]" />

      <header className={`page-header pointer-events-none absolute left-[42px] top-[34px] z-100 opacity-0 transition-[transform,opacity] duration-500 ease-out ${hintHidden ? 'translate-y-[-10px] scale-[0.92] opacity-40' : ''}`}>
        <h1 className="font-['Noto_Serif_SC',serif] text-[clamp(34px,5vw,68px)] font-bold tracking-[0.08em] text-[#f6efe3] [text-shadow:0_0_28px_rgba(232,160,48,0.22)]">🏆 里程碑</h1>
      </header>

      {events.length === 0 ? (
        <div className="absolute inset-0 z-50 flex items-center justify-center font-['DM_Mono',monospace] text-[13px] tracking-widest text-white/35">请在后台添加里程碑事件</div>
      ) : (
        <div ref={scrollRef} className="scroll-container relative z-10 h-full w-full cursor-grab overflow-x-auto overflow-y-hidden [-ms-overflow-style:none] scrollbar-none active:cursor-grabbing">
          <div className="relative h-full min-h-[600px]" style={{ width: totalW }}>
            <svg aria-hidden="true" className="pointer-events-none absolute left-0 top-0 overflow-visible" width={totalW} height={viewportH} style={{ width: totalW, height: '100%' }}>
              <defs>
                <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(232,160,48,.06)" />
                  <stop offset="15%" stopColor="rgba(232,160,48,.5)" />
                  <stop offset="50%" stopColor="rgba(240,180,60,.7)" />
                  <stop offset="85%" stopColor="rgba(232,160,48,.5)" />
                  <stop offset="100%" stopColor="rgba(232,160,48,.06)" />
                </linearGradient>
                <linearGradient ref={tailGradientRef} id="milestone-tail" gradientUnits="userSpaceOnUse" x1={-COMET_TAIL} x2={0} y1={0} y2={0}>
                  <stop offset="0%" stopColor="#e8a030" stopOpacity={0} />
                  <stop offset="70%" stopColor="#f0c060" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="#fff1bd" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="g" />
                  <feMerge>
                    <feMergeNode in="g" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <path d={wavePath} className="wave-glow" />
              <path d={wavePath} className="wave-main" />
              <path d={waveEchoPath} className="wave-echo" />
              <path ref={traceRef} d={cometPath} className="wave-trace" opacity={0} />
              <path ref={tailRef} d={cometPath} className="wave-comet-tail" opacity={0} />
              <g ref={cometRef} className="wave-comet-head" opacity={0}>
                <circle r="14" fill="#e8a030" opacity={0.32} />
                <circle r="6" fill="#fff1bd" />
                <circle r="2.5" fill="#fffaf0" />
              </g>
            </svg>

            {layoutItems.map((item) => (
              <div key={item.event.id} className="milestone-event" data-latest={item.index === events.length - 1 ? '' : undefined}>
                <div
                  className="pointer-events-none absolute z-5 -translate-x-1/2 -translate-y-1/2 select-none font-['Playfair_Display',serif] text-[64px] font-normal italic text-white/2.5"
                  style={{
                    left: item.x,
                    top: item.isAbove ? item.waveY + 70 : item.waveY - 70,
                  }}
                >
                  {extractYear(item.event.eventDate)}
                </div>

                <div className={timelineDotClass} style={{ left: item.x, top: item.waveY }}>
                  <div className="absolute left-[18px] top-[-28px] font-['DM_Mono',monospace] text-[10px] tracking-[0.12em] text-[rgba(255,236,170,0.5)] [text-shadow:0_0_20px_rgba(232,160,48,0.55)]">{String(item.index + 1).padStart(2, '0')}</div>
                  <div className="dot-orbit absolute inset-[-22px] rounded-full border border-[rgba(232,160,48,0.18)] border-b-transparent border-l-[rgba(255,236,170,0.75)]" />
                  <div className="dot-core size-3 rounded-full bg-[linear-gradient(135deg,#f0c060,#d89828)] shadow-[0_0_15px_rgba(232,160,48,0.5),0_0_30px_rgba(232,160,48,0.15)]" />
                  <div className="dot-ring absolute inset-[-8px] rounded-full border-[1.5px] border-[rgba(232,160,48,0.2)]" />
                  <div className="dot-ring-outer absolute inset-[-16px] rounded-full border border-[rgba(232,160,48,0.08)]" />
                </div>

                <div
                  className={`connector absolute z-15 w-px opacity-0 ${item.isAbove ? 'from-above' : 'from-below'}`}
                  style={{
                    left: item.x,
                    top: item.connTop,
                    height: item.connHeight,
                  }}
                />

                <div
                  className={`${glassCardClass} ${item.isAbove ? 'slide-down' : 'slide-up'}`}
                  style={{
                    left: item.x - CARD_W / 2,
                    top: item.cardTop,
                    width: CARD_W,
                  }}
                >
                  <div className="card-image-wrap relative -mb-px overflow-hidden">
                    {item.event.image ? (
                      <button type="button" className="group relative block w-full cursor-pointer appearance-none overflow-hidden border-0 bg-transparent p-0 outline-0" onClick={() => openPreview(item.event.id)} aria-label={`预览${item.event.title}`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img className="card-image block h-[140px] w-full object-cover transition-transform duration-850 ease-out will-change-transform group-hover:scale-[1.04]" src={item.event.image} alt={item.event.title} loading="lazy" />
                        <span className="absolute inset-0 z-3 grid translate-y-2 place-items-center bg-[rgba(6,6,15,0.36)] text-xs tracking-[0.18em] text-white/85 opacity-0 transition-[opacity,transform] duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">点击预览</span>
                      </button>
                    ) : (
                      <div className="card-image h-[140px] w-full bg-[linear-gradient(135deg,rgba(50,30,80,0.4),rgba(30,40,70,0.4))]" />
                    )}
                  </div>
                  <div className="relative z-2 bg-[rgba(14,12,28,0.72)] px-4 pb-3 pt-[15px]">
                    <div className="mb-1 font-['DM_Mono',monospace] text-[10.5px] tracking-[0.12em] text-[rgba(232,160,48,0.65)]">{formatEventDate(item.event.eventDate)}</div>
                    <div className="mb-1.5 font-['Noto_Serif_SC',serif] text-base font-semibold leading-[1.35] text-[#f0ece4]">{item.event.title}</div>
                    {item.event.description ? <div className="mb-2.5 line-clamp-2 overflow-hidden text-xs leading-[1.75] text-[rgba(228,224,216,0.5)]">{item.event.description}</div> : null}
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-[5px]">
                        {(item.event.tags ?? []).map((tag) => (
                          <span key={tag} className="rounded-[20px] border border-white/10 bg-white/4 px-[7px] py-0.5 font-['DM_Mono',monospace] text-[9.5px] tracking-wider text-white/40">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className={`pointer-events-none absolute bottom-6 left-1/2 z-100 flex -translate-x-1/2 items-center gap-2 font-['DM_Mono',monospace] text-[10.5px] tracking-[0.15em] text-white/20 transition-opacity duration-1000 ${hintHidden ? 'opacity-0' : ''}`}>
        <span className="arr">←</span>
        <span>拖拽探索</span>
        <span className="arr">→</span>
      </div>

      <PhotoPreview open={previewOpen} photos={previewPhotos} index={previewIndex} onClose={() => setPreviewOpen(false)} onIndexChange={setPreviewIndex} />
    </section>
  );
}
