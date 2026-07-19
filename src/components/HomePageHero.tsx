import Image from 'next/image';
import { FaArrowRight } from 'react-icons/fa6';

export function HomePageHero() {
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
            <a href="#works" className="inline-flex items-center gap-2 rounded-full bg-[#3d9b8f] px-6 py-4 text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#2f7f75] hover:shadow-[0_14px_32px_rgba(61,155,143,0.22)] active:translate-y-[1px] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d9b8f]/60">
              继续了解 <FaArrowRight className="text-[15px]" />
            </a>
            <a href="https://liuyuyang.net" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-4 text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#3d9b8f]/50 hover:bg-white/5 hover:shadow-[0_14px_32px_rgba(12,17,24,0.3)] active:translate-y-[1px] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d9b8f]/60">
              个人博客
            </a>
            <a href="https://github.com/LiuYuYang01" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-4 text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#3d9b8f]/50 hover:bg-white/5 hover:shadow-[0_14px_32px_rgba(12,17,24,0.3)] active:translate-y-[1px] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d9b8f]/60">
              GitHub
            </a>
          </div>
        </div>
        <div className="relative z-10 mx-auto w-fit">
          <div className="absolute inset-[-14px] rounded-full border border-dashed border-[#3d9b8f]/40" />
          <div className="absolute inset-[-28px] rounded-full bg-[conic-gradient(from_210deg,rgba(61,155,143,0.5),rgba(240,163,94,0.25),transparent_55%,rgba(61,155,143,0.35))] blur-3xl" />
          <Image src="https://q.qlogo.cn/g?b=qq&nk=3311118881&s=640" alt="刘宇阳头像" width={320} height={320} className="relative z-10 h-[300px] w-[300px] rounded-full object-cover shadow-[0_0_0_1px_rgba(232,238,246,0.12),5px_11px_40px_12px_rgba(255,255,255,0.08)] md:h-[340px] md:w-[340px]" priority />
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-6 text-xs font-semibold uppercase tracking-[0.14em] text-white/45 md:mt-12">
        <div>
          角色 <b className="mt-1 block text-sm normal-case tracking-normal text-white">前端 / 全栈</b>
        </div>
        <div>
          坐标 <b className="mt-1 block text-sm normal-case tracking-normal text-white">浙江 · 宁波</b>
        </div>
        <div>
          开源 <b className="mt-1 block text-sm normal-case tracking-normal text-white">ThriveX CMS</b>
        </div>
        <div>
          态度 <b className="mt-1 block text-sm normal-case tracking-normal text-white">热爱驱动</b>
        </div>
      </div>
    </section>
  );
}
