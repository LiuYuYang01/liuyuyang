import Image from 'next/image';
import { FaArrowRight, FaBars, FaEnvelope, FaLink } from 'react-icons/fa6';

const galleryImgs = [
  'https://bu.dusays.com/2025/08/09/689624f3698af.jpg',
  'https://bu.dusays.com/2025/08/09/6896247e7aaf6.jpg',
  'https://bu.dusays.com/2025/08/09/689623fe118af.jpg',
  'https://bu.dusays.com/2025/08/09/6896246086c01.jpg',
  'https://bu.dusays.com/2025/08/09/689624cac990f.jpg',
  'https://bu.dusays.com/2025/08/09/6896247f92f1f.jpg',
  'https://bu.dusays.com/2025/08/09/689624d0475a5.jpg',
  'https://bu.dusays.com/2025/08/09/6896240e1153a.jpg',
  'https://bu.dusays.com/2025/08/09/689624670f0f7.jpg',
  'https://bu.dusays.com/2025/08/09/6896246546c88.jpg',
  'https://bu.dusays.com/2025/08/09/689624592b4bf.jpg',
  'https://bu.dusays.com/2025/08/09/6896245875d65.jpg',
  'https://bu.dusays.com/2025/08/09/68962457e423c.jpg',
  'https://bu.dusays.com/2025/08/09/689623fc681f2.jpg',
];

const techIcons = [
  ['typescript', 'TypeScript'],
  ['javascript', 'JavaScript'],
  ['react', 'React'],
  ['nextdotjs', 'Next.js'],
  ['vuedotjs', 'Vue'],
  ['tailwindcss', 'TailwindCSS'],
  ['html5', 'HTML5'],
  ['css3', 'CSS'],
  ['sass', 'Sass'],
  ['nodedotjs', 'Node.js'],
  ['express', 'Express'],
  ['nestjs', 'NestJS'],
  ['springboot', 'Spring Boot'],
  ['mysql', 'MySQL'],
  ['mongodb', 'MongoDB'],
  ['redis', 'Redis'],
  ['docker', 'Docker'],
  ['nginx', 'Nginx'],
  ['git', 'Git'],
  ['github', 'GitHub'],
  ['vite', 'Vite'],
  ['webpack', 'Webpack'],
  ['prisma', 'Prisma'],
  ['python', 'Python'],
  ['flask', 'Flask'],
  ['vercel', 'Vercel'],
  ['electron', 'Electron'],
];

const projects = [
  ['https://github.com/LiuYuYang01/ThriveX-Admin', 'https://bu.dusays.com/2025/08/29/68b16f22981d4.jpg', 'ThriveX 博客管理系统 · 控制端（新版）', 'Next.js Admin · GitHub'],
  ['https://github.com/LiuYuYang01/ThriveX-Blog', 'https://bu.dusays.com/2025/08/09/689624f3698af.jpg', 'ThriveX 博客管理系统 · 前端', 'Next.js + Tailwind · GitHub'],
  ['https://github.com/LiuYuYang01/Thrive-Admin', 'https://bu.dusays.com/2024/09/17/66e96ca781d49.png', 'ThriveX 博客管理系统 · 控制端（旧版）', '早期版本归档'],
  ['https://liuyuyang.net', 'https://bu.dusays.com/2024/09/18/66ea606eb5aa1.png', '云上校园项目 · 用户端', '小程序 + Egg.js'],
  ['https://liuyuyang.net', 'https://bu.dusays.com/2024/09/18/66ea605d89df7.png', '云上校园项目 · 控制端', '上海市计算机应用能力大赛三等奖'],
];

const wall = [
  ['开源爱好者', '一个人从 0 到 1 做出完整 CMS，太强了。'],
  ['ThriveX 用户', '部署顺滑，界面好看，一直在用。'],
  ['同行前端', 'NextJS + Tailwind 这套组合确实香。'],
  ['黑马同学', '传智三年，靠热爱走到现在，佩服。'],
  ['博客访客', '看了宇阳的年终总结，很有共鸣。'],
  ['社群小伙伴', '有问题群里都会耐心解答，宝藏作者。'],
];

function SectionTitle({ label, title, description }: { label: string; title: React.ReactNode; description?: React.ReactNode }) {
  return (
    <div className="mx-auto mb-12 max-w-4xl text-center">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#3d9b8f]">{label}</p>
      <h2 className="mx-auto max-w-4xl text-balance text-4xl font-bold leading-tight tracking-[-0.03em] text-[#e8eef6] md:text-6xl">
        {title}
      </h2>
      {description ? <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/65 md:text-lg">{description}</p> : null}
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0c1118]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="text-sm font-bold uppercase tracking-[0.22em] text-white">
          LIU <span className="text-[#3d9b8f]">YUYANG</span>
        </a>
        <nav className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.18em] text-white/65 md:flex">
          <a className="transition-none hover:text-white" href="#location">坐标</a>
          <a className="transition-none hover:text-white" href="#story">关于</a>
          <a className="transition-none hover:text-white" href="#works">作品</a>
          <a className="transition-none hover:text-white" href="#skills">技能</a>
          <a className="transition-none hover:text-white" href="#wall">评价</a>
        </nav>
        <a href="#contact" className="hidden rounded-full border border-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white md:inline-flex">
          联系我
        </a>
        <button type="button" className="inline-flex h-11 w-11 items-center justify-center md:hidden">
          <FaBars />
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-16 pt-10 md:px-8 md:pb-20 md:pt-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_30%,rgba(61,155,143,0.22),transparent_50%),radial-gradient(ellipse_at_20%_70%,rgba(240,163,94,0.12),transparent_45%),linear-gradient(180deg,transparent_60%,#0c1118_100%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(232,238,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(232,238,246,0.05)_1px,transparent_1px)] [background-size:72px_72px]" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative z-10 text-center lg:text-left">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#3d9b8f]">一个平凡的人</p>
          <h1 className="text-balance text-5xl font-black leading-none tracking-[-0.05em] text-white md:text-7xl">
            👋 Hello<em className="font-serif font-normal text-[#f0a35e]">,</em>
            <br />
            我叫刘宇阳
          </h1>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-lg text-white lg:justify-start">
            <span>我是一名02年的</span>
            <span className="relative inline-flex min-h-[2.1em] items-center overflow-hidden rounded-md bg-[#539dfd] px-3 py-1 font-semibold text-white">
              <span className="hero-role-anim">前端工程师</span>
            </span>
          </div>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/65 lg:mx-0">
            我的梦想是做一名 <strong className="text-white">技术顶尖的架构师</strong>，奈何学历太低。半山腰风景很美，然而我还是更想到山顶去看看。
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <a href="#works" className="inline-flex items-center gap-2 rounded-full bg-[#e8eef6] px-6 py-4 text-sm font-semibold text-[#0c1118]">
              继续了解 <FaArrowRight className="text-[15px]" />
            </a>
            <a href="https://liuyuyang.net" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-4 text-sm font-semibold text-white">
              个人博客
            </a>
            <a href="https://github.com/LiuYuYang01" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-4 text-sm font-semibold text-white">
              GitHub
            </a>
          </div>
        </div>
        <div className="relative z-10 mx-auto w-fit">
          <div className="absolute inset-[-14px] rounded-full border border-dashed border-[#3d9b8f]/40" />
          <div className="absolute inset-[-28px] rounded-full bg-[conic-gradient(from_210deg,rgba(61,155,143,0.5),rgba(240,163,94,0.25),transparent_55%,rgba(61,155,143,0.35))] blur-3xl" />
          <Image
            src="https://q.qlogo.cn/g?b=qq&nk=3311118881&s=640"
            alt="刘宇阳头像"
            width={320}
            height={320}
            className="relative z-10 h-[300px] w-[300px] rounded-full object-cover shadow-[0_0_0_1px_rgba(232,238,246,0.12),5px_11px_40px_12px_rgba(255,255,255,0.08)] md:h-[340px] md:w-[340px]"
            priority
          />
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-6 text-xs font-semibold uppercase tracking-[0.14em] text-white/45 md:mt-12">
        <div>角色 <b className="mt-1 block text-sm normal-case tracking-normal text-white">前端 / 全栈</b></div>
        <div>坐标 <b className="mt-1 block text-sm normal-case tracking-normal text-white">浙江 · 宁波</b></div>
        <div>开源 <b className="mt-1 block text-sm normal-case tracking-normal text-white">ThriveX CMS</b></div>
        <div>态度 <b className="mt-1 block text-sm normal-case tracking-normal text-white">热爱驱动</b></div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Spring Boot', 'MySQL', 'Docker', 'Vue', 'Node.js', 'Electron'];
  return (
    <div className="overflow-hidden border-y border-white/10 bg-white/5 py-6">
      <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-6 whitespace-nowrap px-5 md:px-8">
        {[...items, ...items].map((item, index) => (
          <span key={`${item}-${index}`} className="text-2xl font-bold tracking-[-0.02em] text-white/60 md:text-[2.2rem]">
            {item} <span className="mx-6 text-[#3d9b8f]">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Gallery() {
  const tracks = [...galleryImgs, ...galleryImgs];
  return (
    <div className="mt-12 space-y-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      <div className="flex w-max gap-5 animate-[marquee_55s_linear_infinite]">
        {tracks.map((src, index) => (
          <Image key={`${src}-${index}`} src={src} alt={`ThriveX 界面 ${index + 1}`} width={320} height={200} className="h-[200px] w-[320px] rounded-xl border border-white/10 object-cover" />
        ))}
      </div>
      <div className="flex w-max gap-5 animate-[marquee_60s_linear_infinite_reverse]">
        {[...galleryImgs].reverse().concat([...galleryImgs].reverse()).map((src, index) => (
          <Image key={`${src}-r-${index}`} src={src} alt={`ThriveX 界面 ${index + 1}`} width={320} height={200} className="h-[200px] w-[320px] rounded-xl border border-white/10 object-cover" />
        ))}
      </div>
    </div>
  );
}

function Page() {
  return (
    <main className="min-h-screen bg-[#0c1118] text-[#e8eef6]">
      <Nav />
      <Hero />

      <section id="location" className="px-5 py-20 md:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <SectionTitle label="01 — Location" title={<>目前我在 <span className="text-[#3d9b8f]">浙江</span> <span className="text-[#f0a35e]">宁波</span> 从事前端开发工程师岗位</>} />
          <div className="relative h-[60vh] min-h-[420px] overflow-hidden rounded-[20px] border border-white/10 bg-[#141c27]">
            <div className="pointer-events-none absolute left-[62%] top-1/2 z-10 -translate-x-1/2 -translate-y-full text-center">
              <i className="mx-auto mb-2 block h-3.5 w-3.5 rotate-[-45deg] rounded-[50%_50%_50%_0] bg-[#539dfd] shadow-[0_0_0_6px_rgba(83,157,253,0.25)]" />
              <span className="rounded-full bg-[#0c1118]/85 px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] text-white">Ningbo · 宁波</span>
            </div>
            <iframe
              title="宁波地图"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.openstreetmap.org/export/embed.html?bbox=121.35%2C29.70%2C122.15%2C30.15&amp;layer=mapnik&amp;marker=29.922533%2C121.853829"
              className="h-full w-full border-0 grayscale-[0.35] brightness-[0.85] contrast-[1.05]"
            />
          </div>
        </div>
      </section>

      <section id="story" className="px-5 py-20 md:px-8">
        <SectionTitle label="02 — Why" title={<>“热爱” 是所有的<br /><em className="font-serif font-normal text-[#f0a35e]">理由与解释</em></>} />
        <div className="mx-auto grid max-w-4xl gap-4 text-center text-xl leading-10 text-white/65 md:text-2xl">
          <p>对于很多人来说写代码是一件 <span className="font-bold text-[#f07178]">痛苦不堪</span> 的事情</p>
          <p>而我不一样，这正是我的 <span className="font-bold text-[#f0a35e]">爱好</span></p>
          <p>每天工作做着自己喜欢的事情还那么挣钱</p>
          <p>简直占据了 <span className="font-bold text-[#6bcf8e]">天时地利人和</span></p>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8">
        <SectionTitle label="03 — Path" title={<>所谓：<em className="font-serif font-normal text-[#f0a35e]">“不谋全局者，不足谋一域”</em></>} />
        <div className="mx-auto grid max-w-4xl gap-4 text-center text-xl leading-10 text-white/65 md:text-2xl">
          <p>我认为只专注一个领域是无法做出一个 <span className="font-bold text-[#6bcf8e]">完整的项目</span></p>
          <p>因为如果只会前端那么做出来的项目是一个没有灵魂的项目</p>
          <p>但只会后端连界面都看不到又能有什么意义呢</p>
          <p>我想具备的是能够一个人完成整个项目的研发的能力</p>
          <p>因此，我踏入了 <span className="font-bold text-[#3d9b8f]">全栈工程师</span> 的探索之路</p>
        </div>
        <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-[16px] border border-white/10 bg-[#141c27]">
          <Image src="https://bu.dusays.com/2025/08/03/688f2a4a19b12.jpg" alt="传智专修学院" width={1280} height={720} className="w-full object-cover" />
        </div>
      </section>

      <section className="px-5 py-20 md:px-8">
        <SectionTitle label="04 — Open Source" title={<>对了，我还有一个 <em className="font-serif font-normal text-[#f0a35e]">身份</em></>} />
        <div className="mx-auto grid max-w-4xl gap-4 text-center text-xl leading-10 text-white/65 md:text-2xl">
          <p>我还是一名 <span className="font-bold text-[#3d9b8f]">开源项目作者</span></p>
        </div>
        <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-[16px] border border-white/10 bg-[#141c27]">
          <Image src="https://bu.dusays.com/2025/08/03/688e4b8493c3f.jpg" alt="开源项目 ThriveX" width={1280} height={720} className="w-full object-cover" />
        </div>
      </section>

      <section id="works" className="px-5 py-20 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle label="05 — Works" title={<>我的作品<em className="font-serif font-normal text-[#f0a35e]">.</em></>} description={<>来自 <a className="text-[#3d9b8f]" href="https://my.liuyuyang.net" target="_blank" rel="noreferrer">my.liuyuyang.net</a> 同源截图与项目。</>} />
          <div className="flex gap-10 text-center text-white/60">
            <div><strong className="block text-4xl font-black text-white">900+</strong><span className="text-xs uppercase tracking-[0.12em]">GitHub Stars</span></div>
            <div><strong className="block text-4xl font-black text-white">3000+</strong><span className="text-xs uppercase tracking-[0.12em]">Commits</span></div>
            <div><strong className="block text-4xl font-black text-white">1000+</strong><span className="text-xs uppercase tracking-[0.12em]">社群用户</span></div>
          </div>
        </div>
        <div className="mx-auto mt-10 grid max-w-7xl gap-5 overflow-x-auto pb-2 [grid-auto-flow:column] [grid-auto-columns:minmax(280px,380px)]">
          {projects.map(([href, src, title, desc]) => (
            <a key={title} href={href} target="_blank" rel="noreferrer" className="overflow-hidden rounded-xl border border-white/10 bg-[#141c27] transition-none hover:-translate-y-1 hover:border-[#3d9b8f]/50">
              <Image src={src} alt={title} width={760} height={475} className="aspect-[16/10] w-full object-cover object-top" />
              <div className="p-5">
                <h3 className="mb-1 text-base font-bold text-white">{title}</h3>
                <p className="text-sm text-white/55">{desc}</p>
              </div>
            </a>
          ))}
        </div>
        <Gallery />
      </section>

      <Marquee />

      <section id="skills" className="px-5 py-20 md:px-8">
        <SectionTitle label="07 — Skills" title={<>下面是我的 <em className="font-serif font-normal text-[#f0a35e]">毕生所学</em></>} description={<>其中我最喜欢的一套组合是： <span className="font-bold text-[#8dd5f8]">NextJS</span> + <span className="font-bold text-[#3d9b8f]">TailwindCSS</span></>} />
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
          {techIcons.map(([slug, label]) => (
            <span key={slug} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/65">
              <Image src={`https://cdn.simpleicons.org/${slug}/e8eef6`} alt="" width={18} height={18} className="h-[18px] w-[18px]" />
              {label}
            </span>
          ))}
        </div>
      </section>

      <section id="wall" className="px-5 py-20 md:px-8">
        <SectionTitle label="08 — Wall" title={<>来自诸多网友对我的<em className="font-serif font-normal text-[#f0a35e]">评价</em></>} />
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
            <h2 className="text-4xl font-bold leading-tight tracking-[-0.03em] text-white md:text-6xl">有想法？<br />一起聊聊。</h2>
            <p className="mt-4 max-w-xl text-white/65">无论是开源协作、技术交流，还是项目机会——欢迎随时敲门。</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="mailto:liuyuyang1024@yeah.net" className="inline-flex items-center gap-2 rounded-full bg-[#e8eef6] px-6 py-4 text-sm font-semibold text-[#0c1118]">
                发送邮件 <FaEnvelope />
              </a>
              <a href="https://my.liuyuyang.net" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-4 text-sm font-semibold text-white">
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
              <a key={name} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex items-center justify-between border-b border-white/10 py-4 text-base font-semibold text-white transition-none hover:pl-2 hover:text-[#3d9b8f]">
                <span>{name}</span>
                <span className="text-xs uppercase tracking-[0.08em] text-white/45">{value}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-6 text-xs font-medium uppercase tracking-[0.08em] text-white/45 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3">
          <p>© {new Date().getFullYear()} 刘宇阳 · 内容与图片来自 liuyuyang</p>
          <a href="#top" className="text-white/70">回到顶部 ↑</a>
        </div>
      </footer>


    </main>
  );
}

export default Page;
