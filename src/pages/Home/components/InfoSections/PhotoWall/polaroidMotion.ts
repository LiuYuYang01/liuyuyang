import gsap from 'gsap';

function measure(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  let matrix = new DOMMatrixReadOnly();

  // 桌面照片由外层抬起，移动端整行倾斜，位置和角度要一起取。
  for (let parent: HTMLElement | null = element; parent; parent = parent.parentElement) {
    const transform = getComputedStyle(parent).transform;
    if (transform !== 'none') matrix = new DOMMatrixReadOnly(transform).multiply(matrix);
  }

  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
    width: element.offsetWidth * Math.hypot(matrix.a, matrix.b),
    height: element.offsetHeight * Math.hypot(matrix.c, matrix.d),
    rotation: Math.atan2(matrix.b, matrix.a) * (180 / Math.PI),
  };
}

const bareFrame = { top: 0, right: 0, bottom: 0, left: 0, opacity: 0 };

export function capturePolaroid(frame: HTMLElement) {
  const photoWindow = frame.firstElementChild;
  if (!(photoWindow instanceof HTMLElement) || !frame.offsetWidth || !photoWindow.offsetWidth || !photoWindow.offsetHeight) return null;
  const sourceImage = photoWindow.querySelector('img');
  const content = photoWindow.cloneNode(true) as HTMLElement;
  const photo = content.querySelector('img');
  if (!sourceImage || !photo) return null;

  const copy = document.createElement('div');
  const border = document.createElement('div');
  const caption = photoWindow.nextElementSibling?.cloneNode(true);
  copy.className = 'photo-wall-flight';
  copy.setAttribute('aria-hidden', 'true');
  copy.inert = true;
  border.className = 'photo-wall-flight-frame';
  content.className = 'photo-wall-flight-image';
  const frameStyle = getComputedStyle(frame);
  border.style.backgroundColor = frameStyle.backgroundColor;
  border.style.borderRadius = frameStyle.borderRadius;
  border.style.boxShadow = frameStyle.boxShadow;
  if (caption) border.append(caption);
  copy.append(border, content);

  photo.removeAttribute('srcset');
  photo.removeAttribute('sizes');
  photo.loading = 'eager';
  photo.src = sourceImage.currentSrc || sourceImage.src;
  const crop = getComputedStyle(sourceImage).transform;
  photo.style.transform = crop;

  const pose = measure(photoWindow);
  const scaleX = pose.width / photoWindow.offsetWidth;
  const scaleY = pose.height / photoWindow.offsetHeight;

  return {
    frame,
    copy,
    photo,
    crop,
    border,
    details: [caption, photo.nextElementSibling].filter((node): node is HTMLElement => node instanceof HTMLElement),
    pose,
    frameEdges: {
      top: -photoWindow.offsetTop * scaleY,
      right: -(frame.offsetWidth - photoWindow.offsetLeft - photoWindow.offsetWidth) * scaleX,
      bottom: -(frame.offsetHeight - photoWindow.offsetTop - photoWindow.offsetHeight) * scaleY,
      left: -photoWindow.offsetLeft * scaleX,
      opacity: 1,
    },
  };
}

export function playPolaroidMotion(
  dialog: HTMLDivElement,
  card: ReturnType<typeof capturePolaroid>,
  closing: boolean,
  onComplete: () => void,
) {
  const image = dialog.querySelector('img');
  const restore = (finish?: () => void) => {
    if (card) {
      card.copy.remove();
      card.frame.style.removeProperty('visibility');
    }
    finish?.();
    gsap.set(dialog, { clearProps: 'opacity' });
    if (image) gsap.set(image, { clearProps: 'opacity' });
  };
  const timeline = gsap.timeline({ onComplete: () => restore(onComplete) });
  if (!closing) gsap.set(dialog, { opacity: 0 });

  if (!card || !image?.offsetWidth || !image.offsetHeight) {
    timeline.to(dialog, { opacity: closing ? 0 : 1, duration: 0.18 });
  } else {
    const expanded = measure(image);
    if (image.naturalWidth && image.naturalHeight) {
      const aspectRatio = image.naturalWidth / image.naturalHeight;
      expanded.width *= Math.min(1, image.offsetHeight * aspectRatio / image.offsetWidth);
      expanded.height *= Math.min(1, image.offsetWidth / (aspectRatio * image.offsetHeight));
    }
    document.body.append(card.copy);
    gsap.set(card.copy, { ...(closing ? expanded : card.pose), xPercent: -50, yPercent: -50 });
    gsap.set(card.border, closing ? bareFrame : card.frameEdges);
    gsap.set(image, { opacity: 0 });
    card.frame.style.visibility = 'hidden';

    if (closing) {
      if (image.complete && image.naturalWidth) card.photo.src = image.currentSrc || image.src;
      gsap.set(card.photo, { transform: 'none' });
      if (card.details.length) {
        gsap.set(card.details, { opacity: 0 });
        timeline.to(card.details, { opacity: 1, duration: 0.12 }, 0.34);
      }
      timeline
        .to(card.copy, { ...card.pose, duration: 0.52, ease: 'power2.inOut' }, 0)
        .to(card.photo, { transform: card.crop, duration: 0.46, ease: 'power2.inOut' }, 0)
        .to(card.border, { ...card.frameEdges, duration: 0.23, ease: 'power2.out' }, 0.25)
        .to(dialog, { opacity: 0, duration: 0.42 }, 0.1);
    } else {
      if (card.details.length) timeline.to(card.details, { opacity: 0, duration: 0.12 }, 0.12);
      timeline
        .to(card.copy, { y: card.pose.y - 20, rotation: card.pose.rotation - 5, duration: 0.12, ease: 'power2.out' }, 0)
        .to(card.copy, { ...expanded, duration: 0.42, ease: 'power2.inOut' }, 0.12)
        .to(card.photo, { transform: 'none', duration: 0.42, ease: 'power2.inOut' }, 0.12)
        .to(card.border, { ...bareFrame, duration: 0.24, ease: 'power2.inOut' }, 0.12)
        .to(dialog, { opacity: 1, duration: 0.42, ease: 'power2.out' }, 0.06)
        .set(image, { opacity: 1 }, 0.54)
        .to(card.copy, { opacity: 0, duration: 0.12 }, 0.54);
    }
  }

  return () => {
    timeline.kill();
    restore();
  };
}
