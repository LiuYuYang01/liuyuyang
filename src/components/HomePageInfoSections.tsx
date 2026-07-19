import Image from 'next/image';
import { SiDocker, SiElectron, SiExpress, SiFlask, SiGithub, SiGit, SiHtml5, SiJavascript, SiMysql, SiNginx, SiNextdotjs, SiNodedotjs, SiNestjs, SiPrisma, SiPython, SiReact, SiRedis, SiSass, SiSpringboot, SiTailwindcss, SiTypescript, SiVercel, SiVite, SiVuedotjs, SiWebpack, SiCss, SiMongodb } from 'react-icons/si';
import { FaEnvelope, FaLink } from 'react-icons/fa6';

import { HomePageSectionTitle } from './HomePageSectionTitle';

const projects = [
  ['https://github.com/LiuYuYang01/ThriveX-Admin', 'https://bu.dusays.com/2025/08/29/68b16f22981d4.jpg', 'ThriveX 博客管理系统 · 控制端（新版）', 'Next.js Admin · GitHub'],
  ['https://github.com/LiuYuYang01/ThriveX-Blog', 'https://bu.dusays.com/2025/08/09/689624f3698af.jpg', 'ThriveX 博客管理系统 · 前端', 'Next.js + Tailwind · GitHub'],
  ['https://github.com/LiuYuYang01/Thrive-Admin', 'https://bu.dusays.com/2024/09/17/66e96ca781d49.png', 'ThriveX 博客管理系统 · 控制端（旧版）', '早期版本归档'],
  ['https://liuyuyang.net', 'https://bu.dusays.com/2024/09/18/66ea606eb5aa1.png', '云上校园项目 · 用户端', '小程序 + Egg.js'],
  ['https://liuyuyang.net', 'https://bu.dusays.com/2024/09/18/66ea605d89df7.png', '云上校园项目 · 控制端', '上海市计算机应用能力大赛三等奖'],
];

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
  { icon: SiGit, label: 'Git' },
] as const;

const wall = [
  ['开源爱好者', '一个人从0 到1 做出完整 CMS，太强了。'],
  ['ThriveX 用户', '部署顺滑，界面好看，一直在用。'],
  ['同行前端', 'NextJS + Tailwind这套组合确实香。'],
  ['黑马同学', '传智三年，靠热爱走到现在，佩服。'],
  ['博客访客', '看了宇阳的年终总结，很有共鸣。'],
  ['社群小伙伴', '有问题群里都会耐心解答，宝藏作者。'],
];

export function HomePageInfoSections() {
  return (
    <>
      <section id="location" className="px-5 py-20 md:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <HomePageSectionTitle
            label="01 — Location"
            title={
              <>
                目前我在 <span className="text-[#3d9b8f]">浙江</span> <span className="text-[#f0a35e]">宁波</span> 从事前端开发工程师岗位
              </>
            }
          />
          <div className="relative h-[60vh] min-h-[420px] overflow-hidden rounded-[20px] border border-white/10 bg-[#141c27]">
            <div className="pointer-events-none absolute left-[62%] top-1/2 z-10 -translate-x-1/2 -translate-y-full text-center">
              <i className="mx-auto mb-2 block h-3.5 w-3.5 rotate-[-45deg] rounded-[50%_50%_50%_0] bg-[#539dfd] shadow-[0_0_0_6px_rgba(83,157,253,0.25)]" />
              <span className="rounded-full bg-[#0c1118]/85 px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] text-white">Ningbo · 宁波</span>
            </div>
            <iframe title="宁波地图" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.openstreetmap.org/export/embed.html?bbox=121.35%2C29.70%2C122.15%2C30.15&amp;layer=mapnik&amp;marker=29.922533%2C121.853829" className="h-full w-full border-0 grayscale-[0.35] brightness-[0.85] contrast-[1.05]" />
          </div>
        </div>
      </section>

      <section id="story" className="px-5 py-20 md:px-8">
        <HomePageSectionTitle
          label="02 — Why"
          title={
            <>
              “热爱” 是所有的
              <br />
              <em className="font-serif font-normal text-[#f0a35e]">理由与解释</em>
            </>
          }
        />
        <div className="mx-auto grid max-w-4xl gap-4 text-center text-xl leading-10 text-white/65 md:text-2xl">
          <p>
            对于很多人来说写代码是一件 <span className="font-bold text-[#f07178]">痛苦不堪</span> 的事情
          </p>
          <p>
            而我不一样，这正是我的 <span className="font-bold text-[#f0a35e]">爱好</span>
          </p>
          <p>每天工作做着自己喜欢的事情还那么挣钱</p>
          <p>
            简直占据了 <span className="font-bold text-[#6bcf8e]">天时地利人和</span>
          </p>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8">
        <HomePageSectionTitle
          label="03 — Path"
          title={
            <>
              所谓：<em className="font-serif font-normal text-[#f0a35e]">“不谋全局者，不足谋一域”</em>
            </>
          }
        />
        <div className="mx-auto grid max-w-4xl gap-4 text-center text-xl leading-10 text-white/65 md:text-2xl">
          <p>
            我认为只专注一个领域是无法做出一个 <span className="font-bold text-[#6bcf8e]">完整的项目</span>
          </p>
          <p>因为如果只会前端那么做出来的项目是一个没有灵魂的项目</p>
          <p>但只会后端连界面都看不到又能有什么意义呢</p>
          <p>我想具备的是能够一个人完成整个项目的研发的能力</p>
          <p>
            因此，我踏入了 <span className="font-bold text-[#3d9b8f]">全栈工程师</span> 的探索之路
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-[16px] border border-white/10 bg-[#141c27]">
          <Image src="https://bu.dusays.com/2025/08/03/688f2a4a19b12.jpg" alt="传智专修学院" width={1280} height={720} className="w-full object-cover" />
        </div>
      </section>

      <section className="px-5 py-20 md:px-8">
        <HomePageSectionTitle
          label="04 — Open Source"
          title={
            <>
              对了，我还有一个 <em className="font-serif font-normal text-[#f0a35e]">身份</em>
            </>
          }
        />
        <div className="mx-auto grid max-w-4xl gap-4 text-center text-xl leading-10 text-white/65 md:text-2xl">
          <p>
            我还是一名 <span className="font-bold text-[#3d9b8f]">开源项目作者</span>
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-[16px] border border-white/10 bg-[#141c27]">
          <Image src="https://bu.dusays.com/2025/08/03/688e4b8493c3f.jpg" alt="开源项目 ThriveX" width={1280} height={720} className="w-full object-cover" />
        </div>
      </section>

      <section id="works" className="px-5 py-20 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <HomePageSectionTitle
            label="05 — Works"
            title={
              <>
                我的作品<em className="font-serif font-normal text-[#f0a35e]">.</em>
              </>
            }
            description={
              <>
                来自{' '}
                <a className="text-[#3d9b8f] transition-colors duration-200 hover:text-[#6bcf8e] focus-visible:outline-none focus-visible:text-[#6bcf8e]" href="https://my.liuyuyang.net" target="_blank" rel="noreferrer">
                  my.liuyuyang.net
                </a>{' '}
                同源截图与项目。
              </>
            }
          />
          <div className="flex gap-10 text-center text-white/60">
            <div>
              <strong className="block text-4xl font-black text-white">900+</strong>
              <span className="text-xs uppercase tracking-[0.12em]">GitHub Stars</span>
            </div>
            <div>
              <strong className="block text-4xl font-black text-white">3000+</strong>
              <span className="text-xs uppercase tracking-[0.12em]">Commits</span>
            </div>
            <div>
              <strong className="block text-4xl font-black text-white">1000+</strong>
              <span className="text-xs uppercase tracking-[0.12em]">社群用户</span>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 grid max-w-7xl gap-5 overflow-x-auto pb-2 [grid-auto-flow:column] [grid-auto-columns:minmax(280px,380px)]">
          {projects.map(([href, src, title, desc]) => (
            <a key={title} href={href} target="_blank" rel="noreferrer" className="overflow-hidden rounded-xl border border-white/10 bg-[#141c27] transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#3d9b8f]/50 hover:shadow-[0_20px_40px_rgba(12,17,24,0.35)] active:translate-y-0 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d9b8f]/50">
              <Image src={src} alt={title} width={760} height={475} className="aspect-[16/10] w-full object-cover object-top" />
              <div className="p-5">
                <h3 className="mb-1 text-base font-bold text-white">{title}</h3>
                <p className="text-sm text-white/55">{desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="skills" className="px-5 py-20 md:px-8">
        <HomePageSectionTitle
          label="07 — Skills"
          title={
            <>
              下面是我的 <em className="font-serif font-normal text-[#f0a35e]">毕生所学</em>
            </>
          }
          description={
            <>
              其中我最喜欢的一套组合是： <span className="font-bold text-[#8dd5f8]">NextJS</span> + <span className="font-bold text-[#3d9b8f]">TailwindCSS</span>
            </>
          }
        />
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
          {techIcons.map(({ icon: Icon, label }) => (
            <span key={label} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/65 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#3d9b8f]/50 hover:bg-white/10 hover:text-white">
              <Icon aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-[#e8eef6]" />
              {label}
            </span>
          ))}
        </div>
      </section>

      <section id="wall" className="px-5 py-20 md:px-8">
        <HomePageSectionTitle
          label="08 — Wall"
          title={
            <>
              来自诸多网友对我的<em className="font-serif font-normal text-[#f0a35e]">评价</em>
            </>
          }
        />
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 xl:grid-cols-3">
          {wall.map(([name, content]) => (
            <article key={name} className="rounded-xl border border-white/10 bg-[#141c27] p-5">
              <header className="mb-4 flex items-center gap-3">
                <Image src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}&backgroundColor=3d9b8f`} alt="" width={36} height={36} className="h-9 w-9 rounded-full" />
                <div>
                  <strong className="block text-sm font-bold text-white">{name}</strong>
                  <span className="text-xs text-white/45">留言墙</span>
                </div>
              </header>
              <p className="text-sm leading-7 text-white/65">{content}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-5 py-20 text-center md:px-8">
        <blockquote className="mx-auto max-w-3xl text-3xl leading-tight text-white md:text-5xl" style={{ fontFamily: '"Instrument Serif", "Noto Serif SC", serif' }}>
          半山腰风景很美，然而我还是更想到山顶去看看。
        </blockquote>
        <p className="mt-5 text-xs uppercase tracking-[0.16em] text-white/45">— GitHub Bio</p>
      </section>

      <section id="contact" className="px-5 pb-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[4px] border border-white/10 bg-[radial-gradient(ellipse_at_100%_0%,rgba(61,155,143,0.15),transparent_50%),radial-gradient(ellipse_at_0%_100%,rgba(240,163,94,0.1),transparent_45%),#141c27] p-8 lg:grid-cols-[1.4fr_1fr] lg:p-16">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#3d9b8f]">09 — Contact</p>
            <h2 className="text-4xl font-bold leading-tight tracking-[-0.03em] text-white md:text-6xl">
              有想法？
              <br />
              一起聊聊。
            </h2>
            <p className="mt-4 max-w-xl text-white/65">无论是开源协作、技术交流，还是项目机会——欢迎随时敲门。</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="mailto:liuyuyang1024@yeah.net" className="inline-flex items-center gap-2 rounded-full bg-[#e8eef6] px-6 py-4 text-sm font-semibold text-[#0c1118] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_14px_32px_rgba(232,238,246,0.16)] active:translate-y-[1px] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d9b8f]/60">
                发送邮件 <FaEnvelope />
              </a>
              <a href="https://my.liuyuyang.net" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-4 text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#3d9b8f]/50 hover:bg-white/5 hover:shadow-[0_14px_32px_rgba(12,17,24,0.3)] active:translate-y-[1px] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d9b8f]/60">
                打开原站 <FaLink />
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            {[
              ['GitHub', 'LiuYuYang01', 'https://github.com/LiuYuYang01'],
              ['Blog', 'liuyuyang.net', 'https://liuyuyang.net'],
              ['Docs', 'ThriveX 文档', 'https://docs.liuyuyang.net/'],
              ['Email', 'liuyuyang1024@yeah.net', 'mailto:liuyuyang1024@yeah.net'],
            ].map(([name, value, href]) => (
              <a key={name} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex items-center justify-between border-b border-white/10 py-4 text-base font-semibold text-white transition-all duration-200 ease-out hover:pl-2 hover:text-[#3d9b8f] active:translate-x-[1px] cursor-pointer focus-visible:outline-none focus-visible:text-[#3d9b8f]">
                <span>{name}</span>
                <span className="text-xs uppercase tracking-[0.08em] text-white/45">{value}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
