'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowUpRight } from 'react-icons/fi';

import './story.scss';

const CHAPTERS = [
  {
    id: 'story-passion',
    label: '起点',
    title: ['让朋友打开', '我的网站'],
    time: '2017—2019',
    art: 'first-site',
    alt: '年轻的开发者坐在家用电脑前，试着搭出自己的第一个网页。',
    detail: true,
    body: '2017 年，我进了站长圈。第一次看到朋友输入域名，就能打开我部署的网站，我特别有成就感。2019 年，我有了自己的个人博客，也开始自学编程，想弄懂网页是怎么做出来的。',
    link: undefined,
  },
  {
    id: 'story-perspective',
    label: '做完整',
    title: ['网页背后', '还有什么？'],
    time: '从前台到后台',
    art: 'building',
    alt: '桌上摊着手绘的项目草图，线条把页面、后台和数据连起来。',
    detail: false,
    body: '我用原生 JavaScript 写过博客前台，后来换成 Vue 3。页面能看了，我又用 Flask 和 MySQL 做后端，给自己做了一个管理后台。一篇文章从写下、保存到被读者打开，我终于能把这几步接起来。',
    link: undefined,
  },
  {
    id: 'story-full-stack',
    label: '开源',
    title: ['终于换上', '自己写的博客'],
    time: '2022—2024',
    art: 'release',
    alt: '显示器同时展示博客前台和文章管理后台，一旁的服务器亮着指示灯。',
    detail: true,
    body: '我用过 WordPress 和 Typecho，也在做自己的博客系统。2022 年，我发布了 Thrive 1.0。到了 2024 年，ThriveX 2.0 发布，我正式把博客换成了自己写的系统。',
    link: { href: 'https://github.com/LiuYuYang01/ThriveX-Admin', label: '查看 ThriveX' },
  },
  {
    id: 'story-architect',
    label: '下一页',
    title: ['还是那个起点'],
    time: '2026 · ThriveX 4.0',
    art: 'next-page',
    alt: '傍晚的工作室里，开发者坐在电脑旁，窗外是亮起灯火的城市。',
    detail: false,
    body: '到了 ThriveX 4.0，我开始花更多时间打磨站长日常会用到的地方，从第一次安装，到后台里的评论和文件管理。做了这么多年，我还是很享受把一个想法变成一个能用的网站。',
    link: { href: 'https://liuyuyang.net/article/2290', label: '读 ThriveX 4.0 的发布故事' },
  },
] as const;

const IMAGE_SIZES = '(min-width: 1280px) 1000px, (min-width: 1024px) 80vw, 100vw';

export function Story() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const chapters = Array.from(section.querySelectorAll<HTMLElement>('.story-chapter'));
    let frame = 0;

    const update = () => {
      frame = 0;
      const readingLine = window.innerHeight * 0.42;
      const index = chapters.findLastIndex((chapter) => chapter.getBoundingClientRect().top <= readingLine);
      setActive(Math.max(0, index));
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(section);

    media.add('(prefers-reduced-motion: no-preference)', () => {
      chapters.forEach((chapter) => {
        const panel = chapter.querySelector('.story-panel');
        const image = panel?.querySelector('img');
        const copy = chapter.querySelector('.story-copy');
        const detail = chapter.querySelector('.story-detail');
        if (!panel || !image || !copy) return;

        const motion = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: chapter, start: 'top 94%', end: 'bottom 12%', scrub: 0.55 },
        });

        motion
          .fromTo(image, { scale: 1.11, yPercent: -4 }, { scale: 1.11, yPercent: 4, duration: 1 }, 0)
          .fromTo(panel, { clipPath: 'inset(9% 0 4% 0)' }, { clipPath: 'inset(0%)', duration: 0.42 }, 0)
          .fromTo(copy, { y: 28, opacity: 0.68 }, { y: 0, opacity: 1, duration: 0.42 }, 0.02);

        if (detail) motion.fromTo(detail, { y: 48, rotate: -3 }, { y: -24, rotate: 1, duration: 1 }, 0);
      });
    });

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    scheduleUpdate();

    return () => {
      media.revert();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} id="story" aria-labelledby="story-title" className="story-comic relative isolate px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <header className="story-intro">
          <h2 id="story-title" className="text-[clamp(3.35rem,9vw,8rem)] leading-[0.96] font-black tracking-[-0.075em] text-balance text-[#f4e7d2]">
            从一个网站<br />
            <em className="font-normal text-[#ebbb78] not-italic">开始</em>
          </h2>
          <p className="max-w-[24em] text-base leading-relaxed text-[#c5b9a7] sm:text-xl sm:leading-loose">
            我小时候想有个自己的网站。后来，这件小事成了我写代码、做开源项目的起点。
          </p>
        </header>

        <nav aria-label="故事章节" className="story-comic-nav sticky top-0 z-10">
          <ol className="grid grid-cols-4">
            {CHAPTERS.map((chapter, index) => (
              <li key={chapter.id}>
                <a
                  href={`#${chapter.id}`}
                  aria-current={active === index ? 'location' : undefined}
                  className="story-link flex min-h-12 cursor-pointer items-center justify-center gap-2 px-1 text-sm text-[#c5b9a7] hover:text-[#f4e7d2] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#d7a35b] sm:justify-start sm:px-4"
                >
                  <span aria-hidden="true" className="hidden font-mono text-[11px] tabular-nums sm:inline">0{index + 1}</span>
                  {chapter.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {CHAPTERS.map((chapter) => (
          <article key={chapter.id} id={chapter.id} aria-labelledby={`${chapter.id}-title`} className="story-chapter" tabIndex={-1}>
            <figure className="story-panel">
              <Image src={`/story/${chapter.art}.webp`} alt={chapter.alt} fill sizes={IMAGE_SIZES} className="object-cover" />
            </figure>
            {chapter.detail && (
              <div className="story-detail" aria-hidden="true">
                <Image src={`/story/${chapter.art}.webp`} alt="" fill sizes={IMAGE_SIZES} className="object-cover" />
              </div>
            )}

            <div className="story-copy">
              <p className="font-mono text-xs tracking-[0.15em] text-[#ebbb78]">{chapter.time}</p>
              <h3 id={`${chapter.id}-title`} className="mt-3 text-[clamp(2rem,4.2vw,4rem)] leading-[1.1] font-black tracking-[-0.055em] text-balance text-[#f4e7d2]">
                {chapter.title.map((phrase) => <span key={phrase} className="inline-block whitespace-nowrap">{phrase}</span>)}
              </h3>
              <p className="mt-4 text-[clamp(1rem,1.4vw,1.2rem)] leading-[1.85] text-[#d1c7b5] sm:mt-5">{chapter.body}</p>
              {chapter.link && (
                <a
                  href={chapter.link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm text-[#ebbb78] underline underline-offset-4 hover:text-[#f4e7d2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d7a35b]"
                >
                  {chapter.link.label}<FiArrowUpRight aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
