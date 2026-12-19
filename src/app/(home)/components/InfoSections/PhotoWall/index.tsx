'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import Image from 'next/image';

import PhotoPreview, { type PhotoItem } from '@/components/PhotoPreview';

import { capturePolaroid, playPolaroidMotion } from './polaroidMotion';
import './photo-wall.scss';

type Slot = {
  top: string;
  left: string;
  width: number;
  rotate: number;
  z: number;
  delay: number;
  bob: number;
  featured?: boolean;
};

/** 夸张散落构图：大小错落、角度夸张、层层交叠 */
const SLOTS: Slot[] = [
  { top: '4%', left: '-2%', width: 300, rotate: -18, z: 4, delay: 0.1, bob: 5.2 },
  { top: '2%', left: '18%', width: 460, rotate: 7, z: 8, delay: 0.4, bob: 6.4, featured: true },
  { top: '6%', left: '48%', width: 280, rotate: -9, z: 5, delay: 0.8, bob: 4.8 },
  { top: '1%', left: '68%', width: 380, rotate: 14, z: 7, delay: 0.2, bob: 5.8 },
  { top: '8%', left: '88%', width: 260, rotate: -22, z: 3, delay: 1.1, bob: 4.4 },
  { top: '34%', left: '4%', width: 340, rotate: 11, z: 6, delay: 0.6, bob: 5.6 },
  { top: '38%', left: '28%', width: 240, rotate: -15, z: 4, delay: 1.3, bob: 4.2 },
  { top: '32%', left: '42%', width: 520, rotate: 3, z: 10, delay: 0.3, bob: 7.2, featured: true },
  { top: '36%', left: '72%', width: 320, rotate: -12, z: 6, delay: 0.9, bob: 5.4 },
  { top: '58%', left: '-4%', width: 360, rotate: 16, z: 5, delay: 0.5, bob: 6.0 },
  { top: '62%', left: '22%', width: 280, rotate: -8, z: 7, delay: 1.0, bob: 4.6 },
  { top: '56%', left: '46%', width: 400, rotate: 19, z: 8, delay: 0.15, bob: 6.8 },
  { top: '64%', left: '70%', width: 300, rotate: -16, z: 5, delay: 0.7, bob: 5.0 },
  { top: '58%', left: '90%', width: 270, rotate: 8, z: 4, delay: 1.2, bob: 4.9 },
];

const MARQUEE_TILTS = [-11, 4, -7] as const;

type Preview = {
  index: number;
  originIndex: number;
  trigger: HTMLButtonElement;
  thumb?: string;
  aspectRatio: number;
};

function getPolaroid(button: HTMLButtonElement) {
  return button.querySelector<HTMLElement>('.photo-wall-polaroid') ?? button;
}

function isVisible(button: HTMLButtonElement) {
  const { top, right, bottom, left, width, height } = getPolaroid(button).getBoundingClientRect();
  return width > 0 && height > 0 && right > 0 && bottom > 0 && left < window.innerWidth && top < window.innerHeight;
}

function prefersMotion() {
  return window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
}

function buildMarqueeRows(photos: string[]) {
  const rows = [0, 1, 2].map((row) => photos.filter((_, i) => i % 3 === row));
  return rows.map((row) => {
    const base = row.length ? row : photos.slice(0, 4);
    const padded = [...base];
    while (padded.length < 6) padded.push(...base);
    return [...padded, ...padded];
  });
}

export function PhotoWall({ photos }: { photos: string[] }) {
  const wallRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const cancelMotionRef = useRef<(() => void) | null>(null);
  const closingRef = useRef(false);
  const [preview, setPreview] = useState<Preview | null>(null);

  useEffect(() => () => cancelMotionRef.current?.(), []);

  if (!photos.length) return null;

  const previewPhotos: PhotoItem[] = photos.map((url, index) => ({
    id: String(index),
    url,
    thumb: preview?.originIndex === index ? preview.thumb : undefined,
    aspectRatio: preview?.originIndex === index ? preview.aspectRatio : undefined,
    alt: '相册照片',
  }));

  const collage = photos.slice(0, SLOTS.length);
  const marqueeRows = buildMarqueeRows(photos);

  const openAt = (index: number, trigger: HTMLButtonElement) => {
    const wall = wallRef.current;
    if (!wall || preview) return;

    const frame = getPolaroid(trigger);
    const image = frame.querySelector('img');
    const thumb = image?.complete && image.naturalHeight ? image.currentSrc : undefined;
    const aspectRatio = image?.naturalHeight ? image.naturalWidth / image.naturalHeight : 4 / 3;
    const scrollbarVisible = window.innerWidth > document.documentElement.clientWidth;
    wall.setAttribute('data-preview-active', scrollbarVisible ? 'reserve-scrollbar' : '');
    const animate = prefersMotion();
    const card = animate ? capturePolaroid(frame) : null;
    flushSync(() => setPreview({ index, originIndex: index, trigger, thumb, aspectRatio }));

    if (animate && dialogRef.current) {
      cancelMotionRef.current = playPolaroidMotion(dialogRef.current, card, false, () => {
        cancelMotionRef.current = null;
      });
    }
  };

  const closePreview = () => {
    const wall = wallRef.current;
    if (!wall || !preview || closingRef.current) return;

    closingRef.current = true;
    cancelMotionRef.current?.();

    const target = preview.index === preview.originIndex && isVisible(preview.trigger)
      ? preview.trigger
      : Array.from(wall.querySelectorAll<HTMLButtonElement>(`[data-photo-index="${preview.index}"]`)).find(isVisible);
    const frame = target ? getPolaroid(target) : undefined;

    const finish = () => {
      flushSync(() => setPreview(null));
      wall.removeAttribute('data-preview-active');
      cancelMotionRef.current = null;
      closingRef.current = false;
      (target ?? preview.trigger).focus({ preventScroll: true });
    };
    if (dialogRef.current && prefersMotion()) {
      cancelMotionRef.current = playPolaroidMotion(dialogRef.current, frame ? capturePolaroid(frame) : null, true, finish);
    } else {
      finish();
    }
  };

  return (
    <section ref={wallRef} id="frames" data-section className="photo-wall relative min-h-[100svh] overflow-hidden py-20 md:py-0">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(215,163,91,0.16),transparent_42%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_70%,rgba(159,232,208,0.12),transparent_46%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(5,6,8,0.55)_100%)]" />
      {/* 标题区压暗，避免白字叠在亮图上 */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[15] h-[42%] bg-[linear-gradient(180deg,rgba(5,6,8,0.92)_0%,rgba(5,6,8,0.55)_48%,transparent_100%)]" />

      <p
        aria-hidden
        className="photo-wall-watermark pointer-events-none absolute left-1/2 top-[42%] z-[1] -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-black leading-none tracking-[-0.08em] text-white/[0.045]"
      >
        FRAMES
      </p>

      <div className="photo-wall-copy relative z-30 mx-auto max-w-7xl px-4 md:absolute md:inset-x-0 md:top-10 md:px-8 lg:top-14">
        <h2
          data-section-title
          className="photo-wall-headline mt-4 max-w-3xl text-balance text-4xl font-black leading-[1.08] tracking-[-0.06em] text-white md:text-6xl lg:text-7xl"
        >
          风景并不惊艳
          <br />
          <em className="font-normal not-italic text-[#e8b86a]">只是回忆加了分</em>
        </h2>
        <p data-reveal className="photo-wall-sub mt-4 max-w-md text-sm leading-7 text-white/78 md:text-base">
          记录那些按下快门的瞬间
        </p>
      </div>

      {/* 桌面：爆炸式散落拼贴 */}
      <div data-reveal className="photo-wall-stage relative mx-auto hidden h-[110svh] max-w-[1600px] md:block">
        {collage.map((photo, index) => {
          const slot = SLOTS[index];
          return (
            <button
              key={`${photo}-${index}`}
              type="button"
              className={`photo-wall-frame group absolute cursor-pointer border-0 bg-transparent p-0 text-left ${slot.featured ? 'photo-wall-frame--hero' : ''}`}
              style={
                {
                  top: slot.top,
                  left: slot.left,
                  width: slot.width,
                  zIndex: slot.z,
                  '--pw-rotate': `${slot.rotate}deg`,
                  '--pw-delay': `${slot.delay}s`,
                  '--pw-bob': `${slot.bob}s`,
                } as CSSProperties
              }
              data-photo-index={index}
              onClick={(event) => openAt(index, event.currentTarget)}
              aria-haspopup="dialog"
              aria-label={`查看照片 ${index + 1}`}
            >
              <span className="photo-wall-lift block">
                <span className="photo-wall-bob block">
                  <span className="photo-wall-polaroid relative block overflow-hidden rounded-[4px] bg-[#f3eee4] p-[10px] pb-9 shadow-[0_28px_80px_rgba(0,0,0,0.55)]">
                    <span className="relative block aspect-[4/3] overflow-hidden bg-[#1a1b1f]">
                      <Image
                        src={photo}
                        alt={`相册照片 ${index + 1}`}
                        fill
                        sizes="(min-width: 768px) 420px, 80vw"
                        className="object-cover"
                      />
                      <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.12),transparent_40%,rgba(5,6,8,0.15))]" />
                    </span>
                    <span className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between font-['Noto_Serif_SC',serif] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2a241c]/70">
                      <span>Frame {String(index + 1).padStart(2, '0')}</span>
                      <span className="text-[#c4923f]">●</span>
                    </span>
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* 移动端：三行夸张倾斜滚动态 */}
      <div data-reveal className="relative mt-10 space-y-[-2.5rem] overflow-hidden py-8 [mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)] md:hidden">
        {marqueeRows.map((row, rowIndex) => (
          <div
            key={`pw-row-${rowIndex}`}
            className="origin-center"
            style={{ transform: `rotate(${MARQUEE_TILTS[rowIndex]}deg)` }}
          >
            <div
              className={`photo-wall-marquee flex w-max gap-4${rowIndex % 2 ? ' photo-wall-marquee--reverse' : ''}`}
              style={{ '--pw-marquee': `${28 + rowIndex * 6}s` } as CSSProperties}
            >
              {row.map((photo, itemIndex) => {
                const globalIndex = photos.indexOf(photo);
                return (
                  <button
                    key={`${rowIndex}-${itemIndex}`}
                    type="button"
                    className="photo-wall-polaroid relative h-[200px] w-[260px] shrink-0 cursor-pointer overflow-hidden rounded-[4px] border-0 bg-[#f3eee4] p-2 pb-7 shadow-[0_18px_50px_rgba(0,0,0,0.5)]"
                    data-photo-index={globalIndex}
                    onClick={(event) => openAt(globalIndex, event.currentTarget)}
                    aria-haspopup="dialog"
                    aria-label={`查看照片 ${globalIndex + 1}`}
                  >
                    <span className="relative block h-full w-full overflow-hidden">
                      <Image src={photo} alt="" fill sizes="260px" className="object-cover" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-20 mt-6 flex items-center justify-between px-4 md:absolute md:inset-x-0 md:bottom-10 md:mt-0 md:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/35">
          Random · {photos.length} shots
        </p>
        <a
          href="https://frame.liuyuyang.net"
          target="_blank"
          rel="noreferrer"
          className="cursor-pointer text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9fe8d0] hover:text-white"
        >
          打开完整相册 →
        </a>
      </div>

      {preview && (
        <PhotoPreview
          open
          photos={previewPhotos}
          index={preview.index}
          onClose={closePreview}
          onIndexChange={(index) => setPreview((current) => current && { ...current, index })}
          dialogRef={dialogRef}
        />
      )}
    </section>
  );
}
