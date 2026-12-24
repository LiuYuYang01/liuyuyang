'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';

import './story.scss';

const CHAPTERS = [
  {
    id: 'story-passion',
    label: '建站',
    title: ['网站是怎么', '做出来的？'],
    time: '2019 · 建站起点',
    art: 'first-site',
    alt: '年轻的开发者坐在家用电脑前，试着搭出自己的第一个网页。',
    body: [
      '💡 我从小就对计算机非常感兴趣，尤其是软件领域。起初，我经常在网上寻找别人开发好的源码，把它部署到服务器，再让大家通过域名访问。我觉得这是一件非常有成就感的事情。⚡',
      '⏳ 记得 2019 年的某一天，我通过搜索引擎了解到了网站是怎么制作的。🌐 从此，命运的齿轮开始转动，⚙️ 为多年以后的恍惚埋下了伏笔。',
    ],
  },
  {
    id: 'story-perspective',
    label: '全栈',
    title: ['不谋全局者，', '不足谋一域'],
    time: '自学编程',
    art: 'next-page',
    alt: '开发者坐在电脑前，窗外是亮起灯火的城市。',
    quote: '半山腰的风景很美，然而我还是更想到山顶去看看。',
    body: [
      '🚀 再往后，我决定自学编程。我了解到网站开发是由前后端组成的。🌐 我认为如果只会前端，那么做出来的不是一个完整的项目，而只会后端，那么连界面都看不到又有什么意义呢？我认为一个对计算机编程真正感兴趣的人一定不会仅限于前端或后端。所谓「不谋全局者，不足谋一域」，自此开启了我的全栈之路。',
      '我的梦想是做一名技术顶尖的程序员，也就是架构师。有句话说得好，「不想当架构师的程序员不是一个好的程序员」。',
      '其实我享受的不仅仅是编写代码的过程，更是亲手将一个想法变成真正可用的产品。这种从无到有、从构想到落地的成就感，正是我始终热爱编程的原因之一。',
    ],
  },
  {
    id: 'story-full-stack',
    label: '求学',
    title: ['在传智', '学习的三年'],
    time: '传智教育',
    art: 'ink-study',
    alt: '几位同学在课堂里围着电脑和项目手稿讨论。',
    body: [
      '我没有选择传统的教育体系，而是选择了传智教育这家 IT 培训机构，因为我觉得这所学校很适合我的节奏。在这里，我认识了来自五湖四海的伙伴，三年里共同学习、共同进步。',
    ],
  },
  {
    id: 'story-architect',
    label: 'ThriveX',
    title: ['做一款属于', '自己的博客系统'],
    time: '2023—2024 · ThriveX',
    art: 'release',
    alt: '显示器同时展示博客前台和文章管理后台，一旁的服务器亮着指示灯。',
    body: [
      '🎉 经过多年的技术沉淀，⏳ 我终于成为了一名独当一面的全栈工程师！👑 这时候我想做出点东西。刚好当时我在用别人的博客系统 Typecho。📚 因为这个系统是用 PHP 写的，我不懂这门语言，没办法扩展功能。我当时觉得这套技术栈已经不算主流，也没必要再花精力去学。最关键的是，那时这个博客系统已经断更了很多年。于是我打算开发一款属于自己的博客系统。💡 我是一个执行力非常强的人，💪 只要我下定决心做一件事，就会不惜一切代价去完成它。🔥',
      '🛠️ 终于在 2023 年，我发布了第一版，使用 Vue 3 和 Python Flask。但当时考虑得不周到，前端没有采用服务端渲染，对 SEO 不够友好。🔍 到了 2024 年底，我陆续发布了第二版，🚀 使用 Next.js 和 Spring Boot，🍃 弥补了旧版的很多缺陷。这个版本我一直在维护，⚡ 项目已经在 GitHub 开源，并且会持续更新、永不收费。💰',
    ],
    link: { href: 'https://github.com/LiuYuYang01/ThriveX-Admin', label: '查看 ThriveX 源码' },
  },
] as const;

const [site, stack, study, thrive] = CHAPTERS;

function ChapterHeading({ chapter }: { chapter: (typeof CHAPTERS)[number] }) {
  return (
    <header className="story-chapter-heading">
      <p className="story-chapter-time font-mono">{chapter.time}</p>
      <h3 id={`${chapter.id}-title`}>{chapter.title.join('')}</h3>
    </header>
  );
}

function StoryFrame({ art, alt, shot, depth }: { art: string; alt: string; shot: string; depth: number }) {
  return (
    <figure className="story-frame" data-shot={shot} data-story-depth={depth} aria-hidden={alt ? undefined : true}>
      <Image src={`/story/${art}.webp`} alt={alt} fill sizes="(min-width: 1024px) 48vw, 92vw" className="object-cover" />
    </figure>
  );
}

export function Story() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const book = section.querySelector<HTMLElement>('.story-book');
    const navigation = book?.querySelector<HTMLElement>('.story-comic-nav');
    const chapters = Array.from(section.querySelectorAll<HTMLElement>('.story-chapter'));
    let frame = 0;

    const update = () => {
      frame = 0;
      const readingLine = window.innerHeight * 0.42;
      const index = chapters.findLastIndex((chapter) => chapter.getBoundingClientRect().top <= readingLine);
      setActive(Math.max(0, index));

      if (book && navigation) {
        const { top, height } = book.getBoundingClientRect();
        const progress = gsap.utils.clamp(0, 1, (readingLine - top) / height);
        navigation.style.setProperty('--story-progress', `${progress}`);
      }
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(section);

    media.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 768px)' }, ({ conditions }) => {
      if (!conditions?.motion) return;
      const distance = conditions.desktop ? 1 : 0.5;

      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: '.story-opening', start: 'top top', end: 'bottom bottom', scrub: 0.35 },
      })
        .to('.story-opening-room', { scale: 1.19, yPercent: -9, rotate: -3, duration: 1 }, 0)
        .to('.story-opening-monitor', { xPercent: 12, yPercent: -38, rotate: 6, scale: 1.18, duration: 1 }, 0)
        .to('.story-opening-hands', { xPercent: -13, yPercent: -58, rotate: -9, scale: 1.29, duration: 1 }, 0)
        .to('.story-opening-copy', { yPercent: -36, opacity: 0, duration: 0.57 }, 0)
        .fromTo('.story-opening-beat', { yPercent: 95, opacity: 0 }, { yPercent: -22, opacity: 1, duration: 0.25 }, 0.22)
        .to('.story-opening-beat', { yPercent: -120, opacity: 0, duration: 0.22 }, 0.51)
        .fromTo('.story-opening-leaf', { y: 0, yPercent: 110 }, { y: 0, yPercent: 0, duration: 0.47, ease: 'power2.inOut' }, 0.53)
        .fromTo('.story-opening-cut', { yPercent: 65, rotate: -11, opacity: 0 }, { yPercent: -69, rotate: 3, opacity: 1, duration: 0.34 }, 0.53)
        .to('.story-opening-cut', { yPercent: -125, opacity: 0, duration: 0.13 }, 0.87);

      section.querySelectorAll<HTMLElement>('.story-chapter-heading, .story-interlude blockquote').forEach((heading) => {
        gsap.from(heading.matches('header') ? heading.children : heading, {
          y: 26 * distance,
          opacity: 0.25,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: heading, start: 'top 88%', once: true },
        });
      });

      section.querySelectorAll<HTMLElement>('.story-frame').forEach((panel) => {
        gsap.fromTo(panel, { clipPath: 'inset(6% 4% 14% 4%)', opacity: 0.2 }, {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'clipPath,opacity',
          scrollTrigger: { trigger: panel, start: 'top 91%', once: true },
        });
      });

      gsap.fromTo('.story-ridge', { clipPath: 'inset(0% 92% 0% 0%)', opacity: 0.25 }, {
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.story-ridge', start: 'top 97%', end: 'center 58%', scrub: 0.45 },
      });

      section.querySelectorAll<HTMLElement>('.story-making, .story-classroom').forEach((art) => {
        gsap.from(art, {
          x: 30 * distance,
          scale: 0.96,
          opacity: 0.18,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: art, start: 'top 90%', once: true },
        });
      });

      section.querySelectorAll<HTMLElement>('[data-story-depth]').forEach((element) => {
        const depth = Number(element.dataset.storyDepth) * (conditions.desktop ? 1 : 0.35);
        gsap.fromTo(element, { y: depth }, {
          y: -depth * 0.45,
          ease: 'none',
          scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: 0.45 },
        });
      });

      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: '.story-night', start: 'top bottom', end: 'bottom bottom', scrub: 0.65 },
      })
        .to('.story-night-landscape', { scale: 1.21, xPercent: -9, yPercent: -7 }, 0)
        .to('.story-night-server', { x: '55vw', yPercent: -22, rotate: 4 }, 0);
    });

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    const anchor = chapters.find((chapter) => `#${chapter.id}` === window.location.hash);
    const anchorFrame = requestAnimationFrame(() => {
      anchor?.scrollIntoView({ behavior: 'instant' });
      scheduleUpdate();
    });

    return () => {
      media.revert();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      cancelAnimationFrame(anchorFrame);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} id="story" aria-labelledby="story-title" className="story-comic relative isolate">
      <h2 id="story-title" className="sr-only">我的故事</h2>
      <header className="story-opening">
        <div className="story-opening-stage">
          <div className="story-opening-room" aria-hidden="true">
            <Image src="/story/ink-room.webp" alt="" fill sizes="100vw" className="object-cover" />
          </div>
          <div className="story-opening-monitor" aria-hidden="true">
            <Image src="/story/ink-monitor.webp" alt="" fill sizes="(min-width: 768px) 40vw, 75vw" className="object-contain" />
          </div>
          <div className="story-opening-hands" aria-hidden="true">
            <Image src="/story/ink-hands.webp" alt="" fill sizes="(min-width: 768px) 60vw, 100vw" className="object-contain" />
          </div>
          <div className="story-opening-copy">
            <p>
              ✨ 我喜欢任何能给我带来<strong>成就感</strong>的事，
              <span>比如编程、设计、剪辑，当然不止这些……</span>
            </p>
            <a href="#story-passion" className="story-read-link cursor-pointer">
              向下读 <FiArrowDown aria-hidden="true" />
            </a>
          </div>
          <p className="story-opening-beat" aria-hidden="true">让大家通过域名访问。</p>
          <div className="story-opening-leaf" aria-hidden="true" />
          <div className="story-opening-cut" aria-hidden="true">
            <Image src="/story/site-upload.webp" alt="" fill sizes="(min-width: 768px) 50vw, 72vw" className="object-cover" />
          </div>
        </div>
      </header>

      <div className="story-book">
        <nav aria-label="故事章节" className="story-comic-nav">
          <ol>
            {CHAPTERS.map((chapter, index) => (
              <li key={chapter.id}>
                <a
                  href={`#${chapter.id}`}
                  aria-current={active === index ? 'location' : undefined}
                  className="story-link cursor-pointer"
                >
                  <span aria-hidden="true" className="font-mono">0{index + 1}</span>
                  {chapter.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article id={site.id} aria-labelledby={`${site.id}-title`} className="story-chapter story-paper" tabIndex={-1}>
          <div className="story-inner">
            <ChapterHeading chapter={site} />
            <p className="story-caption story-caption--left">{site.body[0]}</p>
            <div className="story-spread story-spread--site">
              <StoryFrame art={site.art} alt={site.alt} shot="site" depth={54} />
              <StoryFrame art="site-address" alt="桌上的笔记本画着一幅关于网站地址的草图。" shot="site-detail" depth={-82} />
            </div>
            <p className="story-caption story-caption--right">{site.body[1]}</p>
          </div>
        </article>

        <article id={stack.id} aria-labelledby={`${stack.id}-title`} className="story-chapter story-paper story-paper--stack" tabIndex={-1}>
          <div className="story-inner">
            <ChapterHeading chapter={stack} />
            <p className="story-caption">{stack.body[0]}</p>
            <div className="story-spread story-spread--stack">
              <StoryFrame art="building" alt="纸上画着把博客前台、后台和数据接起来的草图。" shot="stack-notes" depth={53} />
              <StoryFrame art={stack.art} alt={stack.alt} shot="stack-screen" depth={-55} />
            </div>
            <div className="story-interlude">
              <blockquote>「{stack.quote}」</blockquote>
              <p className="story-caption">{stack.body[1]}</p>
              <div className="story-ridge" aria-hidden="true">
                <Image src="/story/paper-ridge.webp" alt="" fill sizes="(min-width: 64rem) 53rem, 92vw" className="object-contain" data-story-depth="14" />
              </div>
            </div>
            <div className="story-reflection">
              <p className="story-caption">{stack.body[2]}</p>
              <div className="story-making" aria-hidden="true">
                <Image src="/story/paper-making.webp" alt="" fill sizes="(min-width: 64rem) 24rem, (min-width: 48rem) 40vw, 85vw" className="object-contain" data-story-depth="14" />
              </div>
            </div>
          </div>
        </article>

        <article id={study.id} aria-labelledby={`${study.id}-title`} className="story-chapter story-paper story-paper--study" tabIndex={-1}>
          <div className="story-inner">
            <div className="story-study-opening">
              <div className="story-study-copy">
                <ChapterHeading chapter={study} />
                <p className="story-caption">{study.body[0]}</p>
              </div>
              <div className="story-classroom" aria-hidden="true">
                <Image src="/story/paper-classroom.webp" alt="" fill sizes="(min-width: 768px) 46vw, 90vw" className="object-contain object-right" data-story-depth="26" />
              </div>
            </div>
            <div className="story-spread story-spread--study">
              <StoryFrame art={study.art} alt={study.alt} shot="study" depth={48} />
              <StoryFrame art="study-explain" alt="两位同学隔着过道一起看纸上的练习题。" shot="study-detail" depth={-67} />
            </div>
          </div>
        </article>

        <article id={thrive.id} aria-labelledby={`${thrive.id}-title`} className="story-chapter story-night" tabIndex={-1}>
          <div className="story-night-backdrop" aria-hidden="true">
            <div className="story-night-landscape">
              <Image src="/story/release-night.webp" alt="" fill sizes="100vw" className="object-cover" />
            </div>
            <div className="story-night-server">
              <Image src="/story/workbench-server.webp" alt="" fill sizes="20vw" className="object-contain" />
            </div>
          </div>
          <div className="story-inner story-night-pages">
            <ChapterHeading chapter={thrive} />
            <p className="story-caption story-caption--left">{thrive.body[0]}</p>
            <div className="story-spread story-spread--night">
              <StoryFrame art={thrive.art} alt={thrive.alt} shot="thrive-site" depth={-70} />
              <StoryFrame art="release-console" alt="暗处的电脑上亮着部署终端，旁边是小型服务器。" shot="thrive-detail" depth={104} />
            </div>
            <p className="story-caption story-caption--right">{thrive.body[1]}</p>
            <div className="story-ending">
              <a href={thrive.link.href} target="_blank" rel="noreferrer" className="story-read-link cursor-pointer">
                {thrive.link.label}<FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
