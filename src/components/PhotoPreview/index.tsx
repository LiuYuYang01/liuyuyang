'use client';

import { useCallback, useEffect, useRef, useState, type Ref } from 'react';
import { FiChevronLeft, FiChevronRight, FiRotateCcw, FiRotateCw, FiX, FiZoomIn, FiZoomOut } from 'react-icons/fi';

export type PhotoItem = {
  id: string;
  url: string;
  thumb?: string;
  alt?: string;
  aspectRatio?: number;
};

type PhotoPreviewProps = {
  open: boolean;
  photos: PhotoItem[];
  index?: number;
  onClose: () => void;
  onIndexChange?: (index: number) => void;
  dialogRef?: Ref<HTMLDivElement>;
};

const preloadedUrls = new Set<string>();

function preloadImage(url: string) {
  if (!url || preloadedUrls.has(url)) return;
  preloadedUrls.add(url);
  const img = new Image();
  img.src = url;
}

export default function PhotoPreview({ open, photos, index = 0, onClose, onIndexChange, dialogRef }: PhotoPreviewProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [rotation, setRotation] = useState(0);
  const [scale, setScale] = useState(1);
  const [currentIndex, setCurrentIndex] = useState(index);
  const [decodedUrl, setDecodedUrl] = useState('');

  const boundedIndex = Math.min(Math.max(index, 0), Math.max(photos.length - 1, 0));

  useEffect(() => {
    if (!open) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 打开预览时同步外部 index
    setCurrentIndex(boundedIndex);
    setRotation(0);
    setScale(1);
  }, [open, boundedIndex]);

  const activeIndex = Math.min(Math.max(currentIndex, 0), Math.max(photos.length - 1, 0));
  const activePhoto = photos[activeIndex];
  const activeUrl = activePhoto?.url;
  const activeThumb = dialogRef ? activePhoto?.thumb : undefined;
  const photoAspectRatio = dialogRef ? activePhoto?.aspectRatio : undefined;
  const hasPhotos = photos.length > 0;
  const hasMultiple = photos.length > 1;

  const setIndex = useCallback(
    (next: number) => {
      const normalized = (next + photos.length) % photos.length;
      setCurrentIndex(normalized);
      onIndexChange?.(normalized);
    },
    [onIndexChange, photos.length],
  );

  const goPrev = useCallback(() => {
    if (!hasMultiple) return;
    setRotation(0);
    setScale(1);
    setIndex(activeIndex - 1);
  }, [activeIndex, hasMultiple, setIndex]);

  const goNext = useCallback(() => {
    if (!hasMultiple) return;
    setRotation(0);
    setScale(1);
    setIndex(activeIndex + 1);
  }, [activeIndex, hasMultiple, setIndex]);

  useEffect(() => {
    if (!open) return;
    photos.forEach((photo) => preloadImage(photo.url));
  }, [open, photos]);

  useEffect(() => {
    if (!open || !activeUrl || !activeThumb) return;
    const image = new Image();
    image.src = activeUrl;
    let active = true;
    void image.decode().then(() => {
      if (active) setDecodedUrl(activeUrl);
    }, () => {});
    return () => {
      active = false;
    };
  }, [open, activeUrl, activeThumb]);

  useEffect(() => {
    if (!open || !hasPhotos) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (dialogRef) closeButtonRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open, hasPhotos, dialogRef]);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, goPrev, goNext]);

  const onImageWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.deltaY < 0) {
      setScale((prev) => Math.min(prev + 0.1, 3));
      return;
    }
    setScale((prev) => Math.max(prev - 0.1, 0.4));
  };

  if (!open || !photos.length || !activePhoto) return null;

  return (
    <div ref={dialogRef} className="fixed inset-0 z-200 flex items-center justify-center bg-black/92" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }} role="dialog" aria-modal aria-label="图片预览">
      <button ref={closeButtonRef} type="button" onClick={onClose} className="absolute right-5 top-5 z-10 inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/80 hover:text-white" aria-label="关闭预览">
        <FiX className="size-5" />
      </button>

      {hasMultiple ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          className="absolute left-5 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-neutral-800/45 text-2xl text-white hover:bg-neutral-800/60"
          aria-label="上一张"
        >
          <FiChevronLeft />
        </button>
      ) : null}

      {hasMultiple ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          className="absolute right-5 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-neutral-800/45 text-2xl text-white hover:bg-neutral-800/60"
          aria-label="下一张"
        >
          <FiChevronRight />
        </button>
      ) : null}

      <div onWheel={onImageWheel} onClick={(e) => e.stopPropagation()} className="relative z-2 flex h-[min(760px,calc(100vh-130px))] w-[min(1040px,calc(100vw-96px))] items-center justify-center [container-type:size]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={activeThumb && decodedUrl !== activeUrl ? activeThumb : activePhoto.url}
          alt={activePhoto.alt || ''}
          className={`select-none object-contain ${dialogRef ? 'max-h-full max-w-full' : 'h-full w-full'}`}
          style={{
            transform: `rotate(${rotation}deg) scale(${scale})`,
            aspectRatio: photoAspectRatio,
            width: photoAspectRatio ? `min(100cqw, ${photoAspectRatio * 100}cqh)` : undefined,
          }}
          draggable={false}
        />
      </div>

      <div onClick={(e) => e.stopPropagation()} className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/20 bg-neutral-500/30 px-4 py-2.5 backdrop-blur-2xl">
        {hasMultiple ? (
          <button type="button" onClick={goPrev} className="inline-flex size-[34px] cursor-pointer items-center justify-center rounded-full text-lg text-neutral-100 hover:bg-white/10" aria-label="上一张">
            <FiChevronLeft />
          </button>
        ) : null}

        <button type="button" onClick={() => setRotation((prev) => prev - 90)} className="inline-flex size-[34px] cursor-pointer items-center justify-center rounded-full text-lg text-neutral-100 hover:bg-white/10" aria-label="向左旋转">
          <FiRotateCcw />
        </button>

        <button type="button" onClick={() => setRotation((prev) => prev + 90)} className="inline-flex size-[34px] cursor-pointer items-center justify-center rounded-full text-lg text-neutral-100 hover:bg-white/10" aria-label="向右旋转">
          <FiRotateCw />
        </button>

        <button type="button" onClick={() => setScale((prev) => Math.max(prev - 0.2, 0.4))} className="inline-flex size-[34px] cursor-pointer items-center justify-center rounded-full text-lg text-neutral-100 hover:bg-white/10" aria-label="缩小">
          <FiZoomOut />
        </button>

        <button type="button" onClick={() => setScale((prev) => Math.min(prev + 0.2, 3))} className="inline-flex size-[34px] cursor-pointer items-center justify-center rounded-full text-lg text-neutral-100 hover:bg-white/10" aria-label="放大">
          <FiZoomIn />
        </button>

        {hasMultiple ? (
          <button type="button" onClick={goNext} className="inline-flex size-[34px] cursor-pointer items-center justify-center rounded-full text-lg text-neutral-100 hover:bg-white/10" aria-label="下一张">
            <FiChevronRight />
          </button>
        ) : null}
      </div>
    </div>
  );
}
