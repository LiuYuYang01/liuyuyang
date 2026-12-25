import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';

import './story.scss';

const CHAPTERS = [
  {
    id: 'story-passion',
    label: '建站',
    time: '2019 · 建站起点',
    backdrop: 'passion',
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
    time: '自学编程',
    backdrop: 'full-stack',
    art: 'next-page',
    alt: '开发者坐在电脑前，窗外是亮起灯火的城市。',
    quote: '半山腰的风景很美，然而我还是更想到山顶去看看。',
    body: [
      '🚀 再往后，我决定自学编程。我了解到网站开发是由前后端组成的。🌐 我认为如果只会前端，那么做出来的不是一个完整的项目，而只会后端，那么连界面都看不到又有什么意义呢？我认为一个对计算机编程真正感兴趣的人一定不会仅限于前端或后端。🧭 所谓「不谋全局者，不足谋一域」，自此开启了我的全栈之路。',
      '我的梦想是做一名技术顶尖的程序员，也就是架构师。有句话说得好，「不想当架构师的程序员不是一个好的程序员」。',
      '💡 其实我享受的不仅仅是编写代码的过程，更是亲手将一个想法变成真正可用的产品。✨ 这种从无到有、从构想到落地的成就感，正是我始终热爱编程的原因之一。',
    ],
  },
  {
    id: 'story-full-stack',
    label: '求学',
    time: '传智教育',
    backdrop: 'ink-study',
    art: 'study-after-class',
    alt: '放学后的自习桌上，台灯照着摊开的笔记和耳机。',
    body: [
      '🎓 我没有选择传统的教育体系，而是选择了传智教育这家 IT 培训机构，因为我觉得这所学校很适合我的节奏。🤝 在这里，我认识了来自五湖四海的伙伴，三年里共同学习、共同进步。',
    ],
  },
  {
    id: 'story-architect',
    label: 'ThriveX',
    time: '2023—2024 · ThriveX',
    backdrop: 'release-night',
    art: 'release',
    alt: '显示器同时展示博客前台和文章管理后台，一旁的服务器亮着指示灯。',
    body: [
      '🎉 经过多年的技术沉淀，⏳ 我终于成为了一名独当一面的全栈工程师！👑 这时候我想做出点东西。刚好当时我在用别人的博客系统 Typecho。📚 因为这个系统是用 PHP 写的，我不懂这门语言，没办法扩展功能。我当时觉得这套技术栈已经不算主流，也没必要再花精力去学。最关键的是，那时这个博客系统已经断更了很多年。于是我打算开发一款属于自己的博客系统。💡 我是一个执行力非常强的人，💪 只要我下定决心做一件事，就会不惜一切代价去完成它。🔥',
      '🛠️ 在 2023 年，我发布了第一版，使用 Vue 3 和 Python Flask。但当时考虑得不周到，前端没有采用服务端渲染，对 SEO 不够友好。🔍 到了 2024 年底，我陆续发布了第二版，🚀 使用 Next.js 和 Spring Boot，🍃 弥补了旧版的很多缺陷。这个版本我一直在维护，⚡ 项目已经在 GitHub 开源，并且会持续更新、永不收费。💰',
    ],
    link: { href: 'https://github.com/LiuYuYang01/ThriveX-Admin', label: '查看 ThriveX 源码' },
  },
] as const;

const [site, stack, study, thrive] = CHAPTERS;

function StoryFrame({ art, alt, shot, depth }: { art: string; alt: string; shot: string; depth: number }) {
  return (
    <figure className="story-frame" data-shot={shot} data-story-depth={depth} aria-hidden={alt ? undefined : true}>
      <img src={`/story/${art}.webp`} alt={alt} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
    </figure>
  );
}

function ChapterBackdrop({ art, children }: { art: string; children?: React.ReactNode }) {
  return (
    <div className="story-chapter-backdrop" aria-hidden="true">
      <div className="story-chapter-landscape">
        <img src={`/story/${art}.webp`} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
      </div>
      {children}
    </div>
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
        .to('.story-opening-room', { scale: 1.08, yPercent: -3 * distance, duration: 1 }, 0)
        .to('.story-opening-monitor', { yPercent: -9 * distance, scale: 1.06, duration: 1 }, 0)
        .to('.story-opening-hands', { yPercent: -15 * distance, scale: 1.1, duration: 1 }, 0)
        .to('.story-opening-copy', { y: -14 * distance, autoAlpha: 0, duration: 0.34, ease: 'power1.inOut' }, 0.38)
        .to('.story-opening-fade', { opacity: 1, duration: 0.48, ease: 'power1.inOut' }, 0.52);

      section.querySelectorAll<HTMLElement>('.story-caption, .story-interlude blockquote').forEach((text) => {
        gsap.from(text, {
          y: 16 * distance,
          opacity: 0.65,
          duration: 0.72,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: text, start: 'top 94%', once: true },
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

      chapters.forEach((chapter) => {
        const landscape = chapter.querySelector('.story-chapter-landscape');
        if (!landscape) return;

        gsap.fromTo(landscape, { scale: 1.09, yPercent: -3 * distance }, {
          scale: 1.18,
          yPercent: 3 * distance,
          ease: 'none',
          scrollTrigger: { trigger: chapter, start: 'top bottom', end: 'bottom top', scrub: 0.65 },
        });
      });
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
            <img src="/story/ink-room.webp" alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
          </div>
          <div className="story-opening-monitor" aria-hidden="true">
            <img src="/story/ink-monitor.webp" alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-contain" />
          </div>
          <div className="story-opening-hands" aria-hidden="true">
            <img src="/story/ink-hands.webp" alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-contain" />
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
          <div className="story-opening-fade" aria-hidden="true" />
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

        <article id={site.id} className="story-chapter story-chapter--site" tabIndex={-1}>
          <ChapterBackdrop art={site.backdrop} />
          <div className="story-inner">
            <p className="story-caption story-caption--left">{site.body[0]}</p>
            <div className="story-spread story-spread--site">
              <StoryFrame art={site.art} alt={site.alt} shot="site" depth={54} />
              <StoryFrame art="site-address" alt="桌上的笔记本画着一幅关于网站地址的草图。" shot="site-detail" depth={-82} />
            </div>
            <p className="story-caption story-caption--right">{site.body[1]}</p>
          </div>
        </article>

        <article id={stack.id} className="story-chapter story-chapter--stack" tabIndex={-1}>
          <ChapterBackdrop art={stack.backdrop} />
          <div className="story-inner">
            <p className="story-caption story-caption--left">{stack.body[0]}</p>
            <div className="story-spread story-spread--stack">
              <StoryFrame art="building" alt="纸上画着把博客前台、后台和数据接起来的草图。" shot="stack-notes" depth={53} />
              <StoryFrame art={stack.art} alt={stack.alt} shot="stack-screen" depth={-55} />
            </div>
          </div>
          <div className="story-interlude">
            <blockquote>「{stack.quote}」</blockquote>
            <p className="story-caption">{stack.body[1]}</p>
            <div className="story-ridge" aria-hidden="true">
              <img src="/story/paper-ridge.webp" alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-contain" data-story-depth="14" />
            </div>
          </div>
          <div className="story-reflection">
            <p className="story-caption">{stack.body[2]}</p>
            <div className="story-making" aria-hidden="true">
              <img src="/story/paper-making.webp" alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-contain" data-story-depth="14" />
            </div>
          </div>
        </article>

        <article id={study.id} className="story-chapter story-chapter--study" tabIndex={-1}>
          <ChapterBackdrop art={study.backdrop} />
          <div className="story-inner">
            <div className="story-study-opening">
              <div className="story-study-copy">
                <p className="story-caption">{study.body[0]}</p>
              </div>
              <div className="story-classroom" aria-hidden="true">
                {/* <img src="/story/paper-classroom.webp" alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-contain object-right" data-story-depth="26" /> */}
              </div>
            </div>
            <div className="story-spread story-spread--study">
              <StoryFrame art={study.art} alt={study.alt} shot="study" depth={48} />
              <StoryFrame art="study-explain" alt="两位同学隔着过道一起看纸上的练习题。" shot="study-detail" depth={-67} />
            </div>
          </div>
        </article>

        <article id={thrive.id} className="story-chapter story-chapter--thrive" tabIndex={-1}>
          <ChapterBackdrop art={thrive.backdrop}>
            <div className="story-night-server">
              <img src="/story/workbench-server.webp" alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-contain" />
            </div>
          </ChapterBackdrop>
          <div className="story-inner">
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
