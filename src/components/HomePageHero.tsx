import Image from 'next/image';
import { FaArrowRight, FaRegCircle } from 'react-icons/fa6';

export function HomePageHero() {
  return (
    <section id="top" data-section className="relative overflow-hidden px-4 pb-10 pt-28 md:px-8 md:pb-16 md:pt-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(159,232,208,0.14),transparent_28%),radial-gradient(circle_at_80%_18%,rgba(215,163,91,0.12),transparent_24%),radial-gradient(circle_at_50%_85%,rgba(97,122,255,0.1),transparent_28%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.16] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:80px_80px]" />
      <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="relative z-10">
          <p data-hero-meta className="mb-5 text-[11px] font-semibold uppercase tracking-[0.34em] text-[#9fe8d0]">
            一个平凡的人
          </p>
          <div className="overflow-hidden">
            <h1 className="text-balance text-5xl font-black leading-[0.9] tracking-[-0.08em] text-white md:text-7xl lg:text-[7.5rem]">
              <span data-hero-word className="block">
                Hello,
              </span>
              <span data-hero-word className="block text-[#f5efe6]">
                我叫
              </span>
              <span data-hero-word className="block text-[#9fe8d0]">
                刘宇阳
              </span>
            </h1>
          </div>
          <div data-hero-meta className="mt-7 max-w-2xl space-y-5 text-sm leading-7 text-white/62 md:text-base md:leading-8">
            <p>
              我是一名02年的 <strong className="text-white">前端工程师</strong>。
            </p>
            <p>
              我的梦想是做一名 <strong className="text-white">技术顶尖的架构师</strong>，奈何学历太低。半山腰风景很美，然而我还是更想到山顶去看看。
            </p>
          </div>
          <div data-hero-meta className="mt-9 flex flex-wrap gap-3">
            <a href="#works" className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f5efe6] px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#050608] transition-transform duration-300 ease-out hover:-translate-y-0.5">
              继续了解 <FaArrowRight />
            </a>
            <a href="https://liuyuyang.net" target="_blank" rel="noreferrer" className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/4 px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.22em] text-white/82 hover:text-white">
              个人博客 <FaRegCircle />
            </a>
            <a href="https://github.com/LiuYuYang01" target="_blank" rel="noreferrer" className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/4 px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.22em] text-white/82 hover:text-white">
              GitHub <FaRegCircle />
            </a>
          </div>
          <div data-hero-meta className="mt-12 grid gap-3 text-[11px] uppercase tracking-[0.22em] text-white/42 sm:grid-cols-4">
            <div className="rounded-[18px] border border-white/10 bg-white/4 p-4">
              <span className="block text-white/68">角色</span>
              <strong className="mt-2 block text-sm tracking-normal text-white">前端 / 全栈</strong>
            </div>
            <div className="rounded-[18px] border border-white/10 bg-white/4 p-4">
              <span className="block text-white/68">坐标</span>
              <strong className="mt-2 block text-sm tracking-normal text-white">浙江 · 宁波</strong>
            </div>
            <div className="rounded-[18px] border border-white/10 bg-white/4 p-4">
              <span className="block text-white/68">开源</span>
              <strong className="mt-2 block text-sm tracking-normal text-white">ThriveX CMS</strong>
            </div>
            <div className="rounded-[18px] border border-white/10 bg-white/4 p-4">
              <span className="block text-white/68">态度</span>
              <strong className="mt-2 block text-sm tracking-normal text-white">热爱驱动</strong>
            </div>
          </div>
        </div>

        <div data-hero-visual data-parallax className="relative mx-auto w-full max-w-[560px]">
          <div className="absolute inset-0 rounded-[36px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.1),rgba(255,255,255,0.02))] shadow-[0_40px_100px_rgba(0,0,0,0.45)] backdrop-blur-sm" />
          <div className="absolute -left-6 top-8 h-24 w-24 rounded-full border border-white/12" />
          <div className="absolute -right-4 bottom-10 h-32 w-32 rounded-full border border-[#9fe8d0]/30" />
          <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-[#0b0f14] p-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
              <Image src="https://q.qlogo.cn/g?b=qq&nk=3311118881&s=640" alt="刘宇阳头像" fill priority sizes="(min-width: 1024px) 560px, 92vw" className="object-cover object-center" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,8,0.04),rgba(5,6,8,0.55))]" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="flex items-end justify-between gap-4 border-t border-white/12 pt-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">Current Focus</p>
                    <p className="mt-2 text-lg font-semibold text-white">前端工程师 / 开源项目作者</p>
                  </div>
                  <span className="rounded-full border border-white/12 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">ThriveX</span>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[22px] border border-white/10 bg-white/4 p-4 text-sm text-white/62">对于很多人来说写代码是一件痛苦不堪的事情，而我不一样，这正是我的爱好。</div>
            <div className="rounded-[22px] border border-[#9fe8d0]/18 bg-[#9fe8d0]/6 p-4 text-sm text-white/72">半山腰风景很美，然而我还是更想到山顶去看看。</div>
          </div>
        </div>
      </div>
    </section>
  );
}
