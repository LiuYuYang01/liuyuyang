import { getWallListAPI } from '@/api/wall';
import type { Wall } from '@/types/wall';
import Image from 'next/image';
import { FaEnvelope, FaLink } from 'react-icons/fa6';
import { SiCss, SiDocker, SiElectron, SiExpress, SiFlask, SiGit, SiGithub, SiHtml5, SiJavascript, SiMongodb, SiMysql, SiNestjs, SiNextdotjs, SiNodedotjs, SiNginx, SiPrisma, SiPython, SiReact, SiRedis, SiSass, SiSpringboot, SiTailwindcss, SiTypescript, SiVercel, SiVite, SiVuedotjs, SiWebpack } from 'react-icons/si';

import { HomePageSectionTitle } from './HomePageSectionTitle';

const projects = [
  ['https://github.com/LiuYuYang01/ThriveX-Admin', 'https://bu.dusays.com/2025/08/29/68b16f22981d4.jpg', 'ThriveX 博客管理系统 · 控制端（新版）', 'Next.js Admin · GitHub'],
  ['https://github.com/LiuYuYang01/ThriveX-Blog', 'https://bu.dusays.com/2025/08/09/689624f3698af.jpg', 'ThriveX 博客管理系统 · 前端', 'Next.js + Tailwind · GitHub'],
  ['https://github.com/LiuYuYang01/Thrive-Admin', 'https://bu.dusays.com/2024/09/17/66e96ca781d49.png', 'ThriveX 博客管理系统 · 控制端（旧版）', '早期版本归档'],
  ['https://liuyuyang.net', 'https://bu.dusays.com/2024/09/18/66ea606eb5aa1.png', '云上校园项目 · 用户端', '小程序 + Egg.js'],
  ['https://liuyuyang.net', 'https://bu.dusays.com/2024/09/18/66ea605d89df7.png', '云上校园项目 · 控制端', '上海市计算机应用能力大赛三等奖'],
] as const;

const techIcons = [
  { icon: SiTypescript, label: 'TypeScript' },
  { icon: SiJavascript, label: 'JavaScript' },
  { icon: SiReact, label: 'React' },
  { icon: SiNextdotjs, label: 'Next.js' },
  { icon: SiVuedotjs, label: 'Vue' },
  { icon: SiTailwindcss, label: 'TailwindCSS' },
  { icon: SiHtml5, label: 'HTML5' },
  { icon: SiCss, label: 'CSS' },
  { icon: SiSass, label: 'Sass' },
  { icon: SiNodedotjs, label: 'Node.js' },
  { icon: SiExpress, label: 'Express' },
  { icon: SiNestjs, label: 'NestJS' },
  { icon: SiSpringboot, label: 'Spring Boot' },
  { icon: SiMysql, label: 'MySQL' },
  { icon: SiMongodb, label: 'MongoDB' },
  { icon: SiRedis, label: 'Redis' },
  { icon: SiDocker, label: 'Docker' },
  { icon: SiNginx, label: 'Nginx' },
  { icon: SiGit, label: 'Git' },
  { icon: SiGithub, label: 'GitHub' },
  { icon: SiVite, label: 'Vite' },
  { icon: SiWebpack, label: 'Webpack' },
  { icon: SiPrisma, label: 'Prisma' },
  { icon: SiPython, label: 'Python' },
  { icon: SiFlask, label: 'Flask' },
  { icon: SiVercel, label: 'Vercel' },
  { icon: SiElectron, label: 'Electron' },
] as const;

const wallTrackConfig = [
  { duration: 42, reverse: false },
  { duration: 50, reverse: true },
  { duration: 38, reverse: false },
  { duration: 46, reverse: true },
  { duration: 44, reverse: false },
  { duration: 52, reverse: true },
  { duration: 40, reverse: false },
] as const;

const getWallRows = (walls: Wall[]) => wallTrackConfig.map((_, rowIndex) => walls.filter((_, itemIndex) => itemIndex % wallTrackConfig.length === rowIndex));

const padWallRow = (row: Wall[], minCount = 8) => {
  if (!row.length) return [];
  const padded = [...row];
  while (padded.length < minCount) padded.push(...row);
  return padded;
};

export async function HomePageInfoSections() {
  const wallRes = await getWallListAPI();
  const walls = Array.isArray(wallRes.data?.result) ? wallRes.data.result.slice(0, 42) : [];
  const wallRows = getWallRows(walls);

  return (
    <>
      <section id="location" data-section className="px-4 py-20 md:px-8 md:py-28">
        <HomePageSectionTitle
          label="01 — Location"
          title={
            <>
              目前我在 <span className="text-[#9fe8d0]">浙江</span> <span className="text-[#d7a35b]">宁波</span> 从事前端开发工程师岗位
            </>
          }
        />
        <div data-reveal className="relative mx-auto h-[58vh] min-h-[420px] max-w-6xl overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04]">
          <div className="pointer-events-none absolute left-[62%] top-1/2 z-10 -translate-x-1/2 -translate-y-full text-center">
            <i className="mx-auto mb-2 block h-3.5 w-3.5 rotate-[-45deg] rounded-[50%_50%_50%_0] bg-[#9fe8d0] shadow-[0_0_0_6px_rgba(159,232,208,0.18)]" />
            <span className="rounded-full bg-[#050608]/85 px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] text-white">Ningbo · 宁波</span>
          </div>
          <iframe title="宁波地图" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.openstreetmap.org/export/embed.html?bbox=121.35%2C29.70%2C122.15%2C30.15&amp;layer=mapnik&amp;marker=29.922533%2C121.853829" className="h-full w-full border-0 grayscale-[0.55] brightness-[0.72] contrast-[1.12]" />
        </div>
      </section>

      <section id="story" data-section className="px-4 py-20 md:px-8 md:py-28">
        <HomePageSectionTitle
          label="02 — Why"
          title={
            <>
              “热爱” 是所有的
              <br />
              <em className="font-normal text-[#d7a35b]">理由与解释</em>
            </>
          }
        />
        <div className="mx-auto grid max-w-5xl gap-4 text-center text-xl leading-10 text-white/62 md:text-2xl">
          <p data-reveal>
            对于很多人来说写代码是一件 <span className="font-bold text-[#f07178]">痛苦不堪</span> 的事情
          </p>
          <p data-reveal>
            而我不一样，这正是我的 <span className="font-bold text-[#d7a35b]">爱好</span>
          </p>
          <p data-reveal>每天工作做着自己喜欢的事情还那么挣钱</p>
          <p data-reveal>
            简直占据了 <span className="font-bold text-[#9fe8d0]">天时地利人和</span>
          </p>
        </div>
      </section>

      <section data-section className="px-4 py-20 md:px-8 md:py-28">
        <HomePageSectionTitle
          label="03 — Path"
          title={
            <>
              所谓：<em className="font-normal text-[#d7a35b]">“不谋全局者，不足谋一域”</em>
            </>
          }
        />
        <div className="mx-auto grid max-w-5xl gap-4 text-center text-xl leading-10 text-white/62 md:text-2xl">
          <p data-reveal>
            我认为只专注一个领域是无法做出一个 <span className="font-bold text-[#9fe8d0]">完整的项目</span>
          </p>
          <p data-reveal>因为如果只会前端那么做出来的项目是一个没有灵魂的项目</p>
          <p data-reveal>但只会后端连界面都看不到又能有什么意义呢</p>
          <p data-reveal>我想具备的是能够一个人完成整个项目的研发的能力</p>
          <p data-reveal>
            因此，我踏入了 <span className="font-bold text-[#9fe8d0]">全栈工程师</span> 的探索之路
          </p>
        </div>
        <div data-reveal data-parallax className="mx-auto mt-12 max-w-6xl overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04]">
          <Image src="https://bu.dusays.com/2025/08/03/688f2a4a19b12.jpg" alt="传智专修学院" width={1280} height={720} className="w-full object-cover" />
        </div>
      </section>

      <section data-section className="px-4 py-20 md:px-8 md:py-28">
        <HomePageSectionTitle
          label="04 — Open Source"
          title={
            <>
              对了，我还有一个 <em className="font-normal text-[#d7a35b]">身份</em>
            </>
          }
        />
        <div className="mx-auto grid max-w-5xl gap-4 text-center text-xl leading-10 text-white/62 md:text-2xl">
          <p data-reveal>
            我还是一名 <span className="font-bold text-[#9fe8d0]">开源项目作者</span>
          </p>
        </div>
        <div data-reveal data-parallax className="mx-auto mt-12 max-w-6xl overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04]">
          <Image src="https://bu.dusays.com/2025/08/03/688e4b8493c3f.jpg" alt="开源项目 ThriveX" width={1280} height={720} className="w-full object-cover" />
        </div>
      </section>

      <section id="works" data-section className="px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <HomePageSectionTitle
            label="05 — Works"
            title={
              <>
                我的作品<em className="font-normal text-[#d7a35b]">.</em>
              </>
            }
            description={
              <>
                来自{' '}
                <a className="text-[#9fe8d0] hover:text-white focus-visible:outline-none focus-visible:text-white" href="https://my.liuyuyang.net" target="_blank" rel="noreferrer">
                  my.liuyuyang.net
                </a>{' '}
                同源截图与项目。
              </>
            }
          />
          <div data-reveal className="grid gap-4 text-white/62 sm:grid-cols-3 lg:min-w-[420px] lg:text-right">
            <div>
              <strong className="block text-4xl font-black text-white">900+</strong>
              <span className="text-[11px] uppercase tracking-[0.2em]">GitHub Stars</span>
            </div>
            <div>
              <strong className="block text-4xl font-black text-white">3000+</strong>
              <span className="text-[11px] uppercase tracking-[0.2em]">Commits</span>
            </div>
            <div>
              <strong className="block text-4xl font-black text-white">1000+</strong>
              <span className="text-[11px] uppercase tracking-[0.2em]">社群用户</span>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 grid max-w-7xl gap-5 overflow-x-auto pb-2 [grid-auto-flow:column] [grid-auto-columns:minmax(290px,390px)]">
          {projects.map(([href, src, title, desc]) => (
            <a key={title} href={href} target="_blank" rel="noreferrer" data-reveal className="group overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.04] transition-transform duration-500 ease-out hover:-translate-y-1.5">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={src} alt={title} fill sizes="(min-width:1024px)390px,90vw" className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,8,0.04),rgba(5,6,8,0.42))]" />
              </div>
              <div className="p-5">
                <h3 className="text-base font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/56">{desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="skills" data-section className="px-4 py-20 md:px-8 md:py-28">
        <HomePageSectionTitle
          label="07 — Skills"
          title={
            <>
              下面是我的 <em className="font-normal text-[#d7a35b]">毕生所学</em>
            </>
          }
          description={
            <>
              其中我最喜欢的一套组合是： <span className="font-bold text-[#8dd5f8]">NextJS</span> + <span className="font-bold text-[#9fe8d0]">TailwindCSS</span>
            </>
          }
        />
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
          {techIcons.map(({ icon: Icon, label }) => (
            <span key={label} data-reveal className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white/64 hover:text-white">
              <Icon aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-[#f5efe6]" />
              {label}
            </span>
          ))}
        </div>
      </section>

      <section id="wall" data-section className="px-4 py-20 md:px-8 md:py-28">
        <HomePageSectionTitle
          label="08 — Wall"
          title={
            <>
              来自诸多网友对我的<em className="font-normal text-[#d7a35b]">留言</em>
            </>
          }
        />
        <div data-reveal className="w-full py-5 md:py-6">
          {walls.length ? (
            <div className="relative h-[70vh] min-h-[560px] w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
              <div className="flex h-full w-full flex-col justify-between py-1">
                {wallRows.map((row, rowIndex) => {
                  const { duration, reverse } = wallTrackConfig[rowIndex];
                  const baseRow = padWallRow(row);
                  const rowWalls = baseRow.length ? [...baseRow, ...baseRow] : [];

                  return rowWalls.length ? (
                    <div key={`wall-row-${rowIndex}`} className="overflow-hidden">
                      <div
                        className="flex w-max items-stretch gap-3"
                        style={{
                          animation: `marquee ${duration}s linear infinite${reverse ? ' reverse' : ''}`,
                        }}
                      >
                        {rowWalls.map((wall, itemIndex) => (
                          <article
                            key={`${wall.id}-${rowIndex}-${itemIndex}`}
                            className="flex w-[min(300px,78vw)] shrink-0 items-start gap-2 px-1 py-1 text-sm md:w-[340px]"
                          >
                            <span className="shrink-0 text-xs font-semibold md:text-sm" style={{ color: wall.color || '#9fe8d0' }}>
                              {wall.name}
                            </span>
                            <span className="shrink-0 text-white/22">：</span>
                            <span className="line-clamp-3 min-w-0 flex-1 text-xs leading-relaxed text-white/68 md:text-sm">{wall.content}</span>
                          </article>
                        ))}
                      </div>
                    </div>
                  ) : null;
                })}
              </div>
            </div>
          ) : (
            <article data-reveal className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5 text-sm text-white/58">
              暂无留言数据
            </article>
          )}
        </div>
      </section>

      <section data-section className="px-4 py-20 text-center md:px-8 md:py-28">
        <blockquote data-section-title className="mx-auto max-w-4xl text-4xl font-black leading-tight tracking-[-0.05em] text-white md:text-6xl">
          半山腰风景很美，然而我还是更想到山顶去看看。
        </blockquote>
        <p data-reveal className="mt-5 text-xs uppercase tracking-[0.16em] text-white/45">— GitHub Bio</p>
      </section>

      <section id="contact" data-section className="px-4 pb-20 md:px-8 md:pb-28">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[30px] border border-white/10 bg-[radial-gradient(circle_at_80%_20%,rgba(159,232,208,0.12),transparent_26%),radial-gradient(circle_at_15%_85%,rgba(215,163,91,0.08),transparent_28%),rgba(255,255,255,0.03)] p-7 md:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:p-14">
          <div>
            <p data-section-title className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#9fe8d0]">09 — Contact</p>
            <h2 data-section-title className="mt-4 text-4xl font-black leading-[0.92] tracking-[-0.06em] text-white md:text-6xl">
              有想法？
              <br />
              一起聊聊。
            </h2>
            <p data-reveal className="mt-4 max-w-xl text-sm leading-7 text-white/58 md:text-base md:leading-8">无论是开源协作、技术交流，还是项目机会，欢迎随时敲门。</p>
            <div data-reveal className="mt-8 flex flex-wrap gap-3">
              <a href="mailto:liuyuyang1024@yeah.net" className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#539dfd] px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#050608] transition-transform duration-300 ease-out hover:-translate-y-0.5">
                发送邮件 <FaEnvelope />
              </a>
              <a href="https://my.liuyuyang.net" target="_blank" rel="noreferrer" className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/4 px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.22em] text-white/80 hover:text-white">
                打开原站 <FaLink />
              </a>
            </div>
          </div>
          <div data-reveal className="flex flex-col gap-3">
            {[
              ['GitHub', 'LiuYuYang01', 'https://github.com/LiuYuYang01'],
              ['Blog', 'liuyuyang.net', 'https://liuyuyang.net'],
              ['Docs', 'ThriveX 文档', 'https://docs.liuyuyang.net/'],
              ['Email', 'liuyuyang1024@yeah.net', 'mailto:liuyuyang1024@yeah.net'],
            ].map(([name, value, href]) => (
              <a key={name} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex items-center justify-between border-b border-white/10 py-4 text-sm font-medium text-white/80 hover:text-[#9fe8d0]">
                <span>{name}</span>
                <span className="text-xs uppercase tracking-[0.12em] text-white/40">{value}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
