'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { FiArrowRight } from 'react-icons/fi';

import './story.scss';

const STORY_IMAGE_SIZES = '(min-width: 1280px) 736px, (min-width: 1024px) 58vw, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)';

const CHAPTERS = [
  {
    id: 'story-passion',
    title: '热爱',
    image: { name: 'passion', alt: '暖色台灯照亮键盘与代码屏幕', position: 'center 38%' },
    body: (
      <>
        对于很多人来说写代码是一件 <em>痛苦不堪</em> 的事情，而我不一样，这正是我的 <em>爱好</em>。
      </>
    ),
  },
  {
    id: 'story-perspective',
    title: '全局',
    image: { name: 'perspective', alt: '横向铺开的三张软件项目规划手稿', position: 'center 55%' },
    body: (
      <>
        所谓：<strong>“不谋全局者，不足谋一域”</strong>。
        <br className="hidden lg:block" />
        只专注一个领域，是无法做出一个完整的项目。
      </>
    ),
  },
  {
    id: 'story-full-stack',
    title: '全栈',
    image: { name: 'full-stack', alt: '工作台上的显示器与下层的小型服务器', position: 'center 45%' },
    body: (
      <>
        如果只会前端，做出来的项目是 <em>没有灵魂</em> 的项目；只会后端，连界面都看不到又能有什么意义。
      </>
    ),
  },
  {
    id: 'story-architect',
    title: '架构师',
    image: { name: 'architect', alt: '以黄铜线连接的三组木质建筑模型', position: 'center 48%' },
    body: (
      <>
        我想具备的是能够 <em>一个人完成整个项目研发</em> 的能力，因此，我踏入了 <strong>全栈工程师</strong> 的探索之路。
      </>
    ),
  },
] as const;

export function Story() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const chapters = [...section.querySelectorAll('article')];
    let frame = 0;

    const update = () => {
      frame = 0;
      const readingLine = Math.max(152, window.innerHeight / 4);
      let index = chapters.length - 1;

      while (index > 0 && chapters[index].getBoundingClientRect().top > readingLine) {
        index--;
      }

      setActive(index);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} id="story" aria-labelledby="story-title" className="relative isolate px-5 py-18 sm:px-8 md:py-24 lg:pt-28 lg:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[min(100svh,880px)] bg-[radial-gradient(ellipse_at_15%_28%,#d7a35b1a,transparent_56%),radial-gradient(ellipse_at_88%_70%,#539dfd12,transparent_48%)]"
      />

      <div className="mx-auto max-w-6xl">
        <h2 id="story-title" className="sr-only">我的故事</h2>
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(16rem,19rem)] lg:gap-x-[clamp(3rem,8vw,7rem)]">
          <nav
            aria-label="故事章节"
            className="sticky top-0 z-10 self-start bg-[#08090b]/95 lg:col-start-2 lg:row-start-1 lg:top-[clamp(5rem,26svh,14rem)] lg:bg-transparent"
          >
            <ol className="grid grid-cols-4 border-b border-white/12 lg:block lg:border-b-0">
              {CHAPTERS.map((chapter, index) => (
                <li key={chapter.id}>
                  <a
                    href={`#${chapter.id}`}
                    aria-current={active === index ? 'location' : undefined}
                    className="story-link grid min-h-12 cursor-pointer place-items-center border-b-2 border-transparent px-1 text-sm text-[#b8b0a4] hover:text-[#f4f0e8] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#d7a35b] lg:grid-cols-[2rem_1fr_auto] lg:place-items-stretch lg:items-center lg:gap-3 lg:border-x-0 lg:border-t lg:border-b-0 lg:border-white/12 lg:px-4 lg:py-3.5 lg:text-lg"
                  >
                    <span aria-hidden="true" className="hidden font-mono text-[11px] tracking-[0.16em] lg:block">{String(index + 1).padStart(2, '0')}</span>
                    {chapter.title}
                    <FiArrowRight aria-hidden="true" className="story-link-arrow hidden size-4 opacity-0 lg:block" />
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            {CHAPTERS.map((chapter) => (
              <article
                key={chapter.id}
                id={chapter.id}
                aria-labelledby={`${chapter.id}-title`}
                tabIndex={-1}
                className="scroll-mt-24 border-b border-white/12 py-11 last:border-b-0 focus:outline-none sm:py-14 lg:flex lg:min-h-[min(62svh,36rem)] lg:scroll-mt-[min(20svh,12rem)] lg:flex-col lg:justify-center lg:py-14"
              >
                <h3 id={`${chapter.id}-title`} className="text-[clamp(3.5rem,8vw,7rem)] leading-[1.1] font-black tracking-[-0.07em] text-[#f4e7d2]">
                  {chapter.title}
                </h3>
                <p className="story-para mt-5 max-w-[28em] text-[clamp(1.075rem,1.65vw,1.55rem)] leading-[1.85] text-[#cbc3b8] max-lg:text-balance sm:mt-7">
                  {chapter.body}
                </p>
                <picture className="relative mt-7 block aspect-[16/10] overflow-hidden rounded-xl border border-white/12 bg-[#151417] sm:mt-8 lg:aspect-[2.1]">
                  <source
                    type="image/webp"
                    srcSet={`/story/${chapter.image.name}-768.webp 768w, /story/${chapter.image.name}.webp 1536w`}
                    sizes={STORY_IMAGE_SIZES}
                  />
                  <Image
                    src={`/story/${chapter.image.name}.webp`}
                    alt={chapter.image.alt}
                    fill
                    unoptimized
                    className="object-cover"
                    style={{ objectPosition: chapter.image.position }}
                  />
                </picture>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
