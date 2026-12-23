'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import './story.scss';

const CHAPTERS = [
  {
    id: 'story-passion',
    title: '热爱',
    scene: '工作台上，暖色台灯照亮键盘。',
    body: (
      <>
        对于很多人来说写代码是一件 <em>痛苦不堪</em> 的事情，而我不一样，这正是我的 <em>爱好</em>。
      </>
    ),
  },
  {
    id: 'story-perspective',
    title: '全局',
    scene: '同一张工作台上，项目规划手稿铺在键盘旁。',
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
    scene: '键盘和手稿留在桌上，桌下的小型服务器亮起。',
    body: (
      <>
        如果只会前端，做出来的项目是 <em>没有灵魂</em> 的项目；只会后端，连界面都看不到又能有什么意义。
      </>
    ),
  },
  {
    id: 'story-architect',
    title: '架构师',
    scene: '系统图从工作台上的物件延伸出来，连起界面、设计与服务。',
    body: (
      <>
        我想具备的是能够 <em>一个人完成整个项目研发</em> 的能力，因此，我踏入了 <strong>全栈工程师</strong> 的探索之路。
      </>
    ),
  },
] as const;

export function Story() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const chapters = [...section.querySelectorAll('article')];
    const desktop = window.matchMedia('(min-width: 64rem)');
    let frame = 0;
    let panelHeight = 0;

    const update = () => {
      frame = 0;
      const readingLine = desktop.matches ? window.innerHeight * 0.42 : panelHeight + 56;
      let index = chapters.length - 1;

      while (index > 0 && chapters[index].getBoundingClientRect().top > readingLine) {
        index--;
      }

      setActive(index);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = () => {
      panelHeight = stage.offsetHeight;
      section.style.setProperty('--story-panel-height', `${panelHeight}px`);
      scheduleUpdate();
    };
    const observer = new ResizeObserver(resize);

    observer.observe(stage);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', resize);
    resize();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} id="story" aria-labelledby="story-title" className="relative isolate px-5 py-18 sm:px-8 md:py-24 lg:pt-28 lg:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[min(100svh,880px)] bg-[radial-gradient(ellipse_at_15%_28%,#d7a35b1a,transparent_56%),radial-gradient(ellipse_at_88%_70%,#539dfd12,transparent_48%)]"
      />

      <div className="mx-auto max-w-7xl">
        <h2 id="story-title" className="sr-only">我的故事</h2>
        <div className="lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-x-[clamp(2rem,5vw,5rem)]">
          <div ref={stageRef} className="sticky top-0 z-10 self-start bg-[#08090b] pb-2 lg:col-start-2 lg:row-start-1 lg:top-[clamp(2rem,10svh,7rem)] lg:bg-transparent lg:pb-0">
            <div className="story-workbench mx-auto" role="img" aria-label={CHAPTERS[active].scene}>
              <Image src="/story/workbench.webp" alt="" fill unoptimized className="object-cover" />
              <div className="story-workbench-layer story-workbench-plans" data-visible={active >= 1} aria-hidden="true">
                <Image src="/story/workbench-plans.webp" alt="" fill unoptimized className="object-contain" />
              </div>
              <div className="story-workbench-layer story-workbench-server" data-visible={active >= 2} aria-hidden="true">
                <Image src="/story/workbench-server.webp" alt="" fill unoptimized className="object-contain" />
              </div>
              <div className="story-workbench-diagram" data-visible={active === 3} aria-hidden="true">
                <div className="story-workbench-nodes font-mono">
                  <span>界面</span>
                  <span>设计</span>
                  <span>服务</span>
                </div>
                <span className="story-workbench-trace story-workbench-trace--interface" />
                <span className="story-workbench-trace story-workbench-trace--design" />
                <span className="story-workbench-trace story-workbench-trace--service" />
              </div>
            </div>

            <nav aria-label="故事章节" className="story-chapter-nav mx-auto">
              <ol className="grid grid-cols-4 border-b border-white/12">
                {CHAPTERS.map((chapter, index) => (
                  <li key={chapter.id}>
                    <a
                      href={`#${chapter.id}`}
                      aria-current={active === index ? 'location' : undefined}
                      className="story-link flex min-h-11 cursor-pointer items-center justify-center gap-2 border-b-2 border-transparent px-1 text-sm text-[#b8b0a4] hover:text-[#f4f0e8] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#d7a35b] lg:min-h-14 lg:text-base"
                    >
                      <span aria-hidden="true" className="hidden font-mono text-[11px] tracking-[0.12em] sm:inline">{String(index + 1).padStart(2, '0')}</span>
                      {chapter.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            {CHAPTERS.map((chapter) => (
              <article
                key={chapter.id}
                id={chapter.id}
                aria-labelledby={`${chapter.id}-title`}
                tabIndex={-1}
                className="story-chapter flex min-h-[clamp(14rem,42svh,26rem)] flex-col border-b border-white/12 py-10 last:border-b-0 focus:outline-none sm:py-12 lg:min-h-[clamp(20rem,62svh,38rem)] lg:justify-center lg:py-14"
              >
                <h3 id={`${chapter.id}-title`} className="text-[clamp(3.25rem,7vw,6.5rem)] leading-[1.1] font-black tracking-[-0.07em] text-[#f4e7d2]">
                  {chapter.title}
                </h3>
                <p className="story-para mt-5 max-w-[28em] text-[clamp(1.075rem,1.55vw,1.375rem)] leading-[1.85] text-[#cbc3b8] sm:mt-7">
                  {chapter.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
