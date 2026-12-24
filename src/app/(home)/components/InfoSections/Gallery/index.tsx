'use client';

import Image from 'next/image';
import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { FiArrowLeft, FiArrowRight, FiMaximize2 } from 'react-icons/fi';

import PhotoPreview from '@/components/PhotoPreview';

import styles from './index.module.scss';

const galleryPhotos = [
  { id: '689624f3698af', url: 'https://bu.dusays.com/2025/08/09/689624f3698af.jpg' },
  { id: 'dashboard', url: '/gallery/dashboard.png' },
  { id: 'sites', url: '/gallery/sites.png' },
  { id: 'editor', url: '/gallery/editor.png' },
  { id: 'files', url: '/gallery/files.png' },
  { id: '6896247e7aaf6', url: 'https://bu.dusays.com/2025/08/09/6896247e7aaf6.jpg' },
  { id: '689623fe118af', url: 'https://bu.dusays.com/2025/08/09/689623fe118af.jpg' },
  { id: '6896246086c01', url: 'https://bu.dusays.com/2025/08/09/6896246086c01.jpg' },
  { id: '6896247f92f1f', url: 'https://bu.dusays.com/2025/08/09/6896247f92f1f.jpg' },
].map((photo, index) => ({ ...photo, alt: `ThriveX 界面 ${index + 1}` }));

const slots = [
  { x: 0, y: 0, turn: 0, tilt: 0, scale: 1, depth: 4 },
  { x: 27.5, y: -1.2, turn: -31, tilt: 7, scale: 0.64, depth: 3 },
  { x: 40.5, y: 8.5, turn: -37, tilt: 10, scale: 0.52, depth: 2 },
  { x: 24.5, y: 14, turn: -21, tilt: 6, scale: 0.42, depth: 2 },
  { x: 9, y: 16.8, turn: -8, tilt: 2.5, scale: 0.36, depth: 1 },
  { x: -9, y: 16.8, turn: 8, tilt: -2.5, scale: 0.36, depth: 1 },
  { x: -24.5, y: 14, turn: 21, tilt: -6, scale: 0.42, depth: 2 },
  { x: -40.5, y: 8.5, turn: 37, tilt: -10, scale: 0.52, depth: 2 },
  { x: -27.5, y: -1.2, turn: 31, tilt: -7, scale: 0.64, depth: 3 },
];

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const activeCardRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const count = galleryPhotos.length;

  function step(direction: number) {
    setActiveIndex((index) => (index + direction + count) % count);
  }

  function resetDrag(stage: HTMLDivElement) {
    dragStart.current = null;
    stage.removeAttribute('data-dragging');
    stage.style.removeProperty('--drag-x');
  }

  function endSwipe(event: PointerEvent<HTMLDivElement>) {
    const start = dragStart.current;
    if (start?.id !== event.pointerId) return;

    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    resetDrag(event.currentTarget);
    if (Math.abs(x) < 36 || Math.abs(x) < Math.abs(y) * 1.2) return;

    swiped.current = true;
    step(x < 0 ? 1 : -1);
  }

  return (
    <section
      id="studio"
      data-section
      aria-labelledby="studio-title"
      className={`${styles.gallery} relative isolate overflow-clip pt-18 pb-18 md:pt-24 md:pb-24`}
      onKeyDown={(event) => {
        if (previewIndex !== null || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
        event.preventDefault();
        step(event.key === 'ArrowLeft' ? -1 : 1);
        if (event.target === activeCardRef.current) {
          requestAnimationFrame(() => activeCardRef.current?.focus({ preventScroll: true }));
        }
      }}
    >
      <header className="relative z-10 mx-auto max-w-3xl px-5 text-center">
        <h2
          id="studio-title"
          data-section-title
          className="font-sans text-[clamp(3.75rem,11vw,9rem)] leading-[0.9] font-black tracking-[-0.055em] text-[#f4f0e8]"
        >
          Thrive<span className={styles.titleAccent}>X</span>
        </h2>
        <p data-section-title className="mt-5 text-sm leading-relaxed text-white/65 md:mt-6 md:text-base">
          这是我迄今为止投入时间和精力最多的开源项目。
        </p>
      </header>

      <div className={`${styles.frame} mx-auto mt-5 md:mt-7`}>
        <div
          className={styles.stage}
          onPointerDown={(event) => {
            if (!event.isPrimary || event.button !== 0) return;
            swiped.current = false;
            dragStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
          }}
          onPointerUp={endSwipe}
          onPointerCancel={(event) => resetDrag(event.currentTarget)}
          onPointerMove={(event) => {
            const stage = event.currentTarget;
            const start = dragStart.current;
            if (start?.id === event.pointerId) {
              const x = event.clientX - start.x;
              const y = event.clientY - start.y;
              if (Math.abs(x) > 10 && Math.abs(x) > Math.abs(y) * 1.2) {
                if (!stage.hasPointerCapture(event.pointerId)) stage.setPointerCapture(event.pointerId);
                stage.setAttribute('data-dragging', '');
              }
              if (stage.hasAttribute('data-dragging')) {
                stage.style.setProperty('--drag-x', `${Math.max(-54, Math.min(54, x * 0.33))}px`);
              }
            }
            if (event.pointerType !== 'mouse') return;
            const bounds = stage.getBoundingClientRect();
            stage.style.setProperty('--light-x', `${(event.clientX - bounds.left - bounds.width / 2) * 0.2}px`);
          }}
          onPointerLeave={(event) => {
            const stage = event.currentTarget;
            if (!stage.hasPointerCapture(event.pointerId)) resetDrag(stage);
            stage.style.removeProperty('--light-x');
          }}
          onClickCapture={(event) => {
            if (!swiped.current || event.detail === 0) return;
            swiped.current = false;
            event.stopPropagation();
          }}
        >
          <div data-reveal aria-hidden="true" className={styles.scenery}>
            <div className={styles.halo} />
            <div className={styles.floor} />
            <div className={`${styles.rim} ${styles.rimRear}`} />
            <div className={styles.rim} />
          </div>

          {galleryPhotos.map((photo, index) => {
            const offset = (index - activeIndex + count) % count;
            const active = offset === 0;
            const slot = slots[offset];

            return (
              <div
                key={photo.id}
                className={styles.slot}
                data-position={offset === count - 1 ? 'left' : offset === 1 ? 'right' : active ? 'center' : 'back'}
                style={{
                  '--x': `${slot.x}cqw`,
                  '--y': `${slot.y}cqw`,
                  '--turn': `${slot.turn}deg`,
                  '--tilt': `${slot.tilt}deg`,
                  '--scale': slot.scale,
                  zIndex: slot.depth,
                } as CSSProperties}
              >
                <div data-reveal>
                  <button
                    ref={active ? activeCardRef : undefined}
                    type="button"
                    className={styles.card}
                    tabIndex={active ? 0 : -1}
                    aria-label={`${active ? '放大' : '切换至'}${photo.alt}`}
                    aria-haspopup={active ? 'dialog' : undefined}
                    onClick={() => {
                      if (active) setPreviewIndex(index);
                      else setActiveIndex(index);
                    }}
                  >
                    <span className={styles.screen}>
                      <Image
                        src={photo.url}
                        alt=""
                        fill
                        draggable={false}
                        sizes="(min-width: 1700px) 570px, (min-width: 768px) 35vw, (min-width: 640px) 500px, 78vw"
                        className="object-cover object-top"
                      />
                    </span>
                    {active && (
                      <span aria-hidden="true" className="absolute right-2.5 bottom-2.5 grid size-8 place-items-center rounded-md bg-[#050608]/85 text-white md:right-3 md:bottom-3 md:size-9">
                        <FiMaximize2 className="size-3.5" />
                      </span>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-fit items-center gap-2 font-sans md:gap-5">
        <button type="button" className={styles.arrow} onClick={() => step(-1)} aria-label="上一张界面">
          <FiArrowLeft aria-hidden="true" className="size-4" />
        </button>
        <div className="flex flex-col items-center gap-0.5">
          <p aria-live="polite" aria-atomic="true" className="text-center text-xs leading-none tracking-widest text-white/65 tabular-nums">
            界面 <span className="text-[#e1fff5]">{String(activeIndex + 1).padStart(2, '0')}</span> / {String(count).padStart(2, '0')}
          </p>
          <div className="flex" role="group" aria-label="选择项目截图">
            {galleryPhotos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                className={styles.marker}
                aria-label={photo.alt}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>
        <button type="button" className={styles.arrow} onClick={() => step(1)} aria-label="下一张界面">
          <FiArrowRight aria-hidden="true" className="size-4" />
        </button>
      </div>
      <p className="mt-3 text-center font-sans text-xs text-white/60">拖动或滑动切换界面</p>

      {previewIndex !== null && createPortal(
        <PhotoPreview
          open
          photos={galleryPhotos}
          index={previewIndex}
          dialogRef={dialogRef}
          onClose={() => {
            setPreviewIndex(null);
            requestAnimationFrame(() => activeCardRef.current?.focus({ preventScroll: true }));
          }}
        />,
        document.body,
      )}
    </section>
  );
}
