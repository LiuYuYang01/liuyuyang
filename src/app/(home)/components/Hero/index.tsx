import Image from 'next/image';
import { FaBookOpen, FaGithub } from 'react-icons/fa6';
import { FiArrowDown } from 'react-icons/fi';

import { Earth } from '../Earth';

const orbitTags = [
  { label: '🤖️ 数码科技爱好者', className: 'left-[2%] top-[8%] w-[42%]' },
  { label: '🔍 分享与热心帮助', className: 'right-[0%] top-[8%] w-[44%]' },
  { label: '💻 全栈开发工程师', className: 'left-[0%] top-[34%] w-[36%]' },
  { label: '源于热爱而发电 ✨', className: 'right-[4%] top-[34%] w-[34%]' },
  { label: '开源项目作者 🥳', className: 'left-[6%] bottom-[12%] w-[40%]' },
  { label: '热爱漫无边际 🎉', className: 'right-[4%] bottom-[12%] w-[34%]' },
] as const;

export function Hero() {
  return (
    <section id="top" data-section className="relative min-h-screen overflow-hidden px-4 pb-10 pt-28 md:px-8 md:pb-16 md:pt-32 motion-safe:lg:overflow-visible">
      <Earth />
      <div className="relative z-10 mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <p data-hero-meta className="mb-5 text-[11px] font-semibold uppercase tracking-[0.34em] text-[#539dfd]">
            一个平凡的人
          </p>
          <div className="overflow-hidden">
            <h1 className="text-balance font-black tracking-[-0.06em] text-white">
              <span data-hero-word className="mb-4 flex items-center gap-3 text-[2rem] leading-none md:mb-5 md:text-5xl lg:text-[3.5rem]">
                <span aria-hidden className="inline-block origin-bottom translate-y-0.5 text-[0.92em]">
                  👋
                </span>
                <span>Hello,</span>
              </span>
              <span data-hero-word className="block text-5xl leading-[1.12] text-[#f5efe6] md:text-7xl lg:text-[6.75rem]">
                我叫
              </span>
              <span data-hero-word className="mt-1 block text-5xl leading-[1.08] text-[#539dfd] md:text-7xl lg:text-[7.25rem]">
                刘宇阳
              </span>
            </h1>
          </div>
          <div data-hero-meta className="mt-7 max-w-2xl space-y-5 text-sm leading-7 text-white/62 md:text-base md:leading-8">
            <p>
              我是一名02年的 <strong className="text-white">全栈工程师</strong>。
            </p>
            <p>
            一直对网站开发领域很感兴趣，<strong className="text-white">从小就希望有一个属于自己的网站</strong>，在17年时候成功进入站长圈，并通过各种自学，以及各种折腾，才有了你现在看到的这个网站
            </p>
          </div>
          <div data-hero-meta className="mt-9 flex flex-wrap gap-3">
            <a href="https://liuyuyang.net" target="_blank" rel="noreferrer" className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#539dfd] px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#050608] shadow-[0_10px_30px_rgba(83,157,253,0.2)] motion-safe:transition-[translate,scale,box-shadow] motion-safe:duration-300 ease-out motion-safe:hover:-translate-y-1 motion-safe:hover:scale-[1.02] hover:shadow-[0_14px_34px_rgba(83,157,253,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#539dfd]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050608]">
              个人博客 <FaBookOpen className="transition-transform duration-300 ease-out group-hover:scale-110" />
            </a>
            <a href="https://github.com/LiuYuYang01" target="_blank" rel="noreferrer" className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.22em] text-white shadow-lg shadow-blue-500/20 backdrop-blur-xl motion-safe:transition-[translate,scale,box-shadow] motion-safe:duration-300 ease-out motion-safe:hover:-translate-y-1 motion-safe:hover:scale-[1.02] hover:border-white/25 hover:bg-white/15 hover:shadow-[0_14px_34px_rgba(59,130,246,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#539dfd]/55 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050608]">
              GitHub <FaGithub className="transition-transform duration-300 ease-out group-hover:rotate-12" />
            </a>
            <a href="#story" className="group inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-sm text-[#9fe8d0] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9fe8d0]">
              开始浏览 <FiArrowDown aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5 motion-safe:group-focus-visible:translate-y-0.5" />
            </a>
          </div>
          <div data-hero-meta className="mt-12 grid gap-3 text-[11px] uppercase tracking-[0.22em] text-white/42 sm:grid-cols-4">
            <div className="rounded-[18px] border border-white/15 bg-white/10 p-4 shadow-lg shadow-blue-500/20 backdrop-blur-xl">
              <span className="block text-white/68">角色</span>
              <strong className="mt-2 block text-sm tracking-normal text-white">前端 / 后端</strong>
            </div>
            <div className="rounded-[18px] border border-white/15 bg-white/10 p-4 shadow-lg shadow-blue-500/20 backdrop-blur-xl">
              <span className="block text-white/68">坐标</span>
              <strong className="mt-2 block text-sm tracking-normal text-white">浙江 · 宁波</strong>
            </div>
            <div className="rounded-[18px] border border-white/15 bg-white/10 p-4 shadow-lg shadow-blue-500/20 backdrop-blur-xl">
              <span className="block text-white/68">开源</span>
              <strong className="mt-2 block text-sm tracking-normal text-white">ThriveX</strong>
            </div>
            <div className="rounded-[18px] border border-white/15 bg-white/10 p-4 shadow-lg shadow-blue-500/20 backdrop-blur-xl">
              <span className="block text-white/68">态度</span>
              <strong className="mt-2 block text-sm tracking-normal text-white">热爱驱动</strong>
            </div>
          </div>
        </div>

        <div data-hero-visual className="relative mx-auto flex w-full max-w-[560px] items-center justify-center py-8 lg:py-10">
          <div data-hero-light aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,#539dfd26,transparent_62%)]" />
          <div data-parallax className="relative flex h-[520px] w-full items-center justify-center md:h-[560px]">
            <div data-orbit-avatar className="absolute z-10 h-[220px] w-[220px] cursor-pointer overflow-hidden rounded-full border border-white/12 bg-[#0b0f14] p-2 shadow-[0_24px_70px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-out hover:scale-[1.04] md:h-[250px] md:w-[250px]">
              <div className="relative h-full w-full overflow-hidden rounded-full bg-white/5">
                <Image src="https://q.qlogo.cn/g?b=qq&nk=3311118881&s=640" alt="刘宇阳头像" fill priority sizes="(min-width:1024px)250px,250px" className="object-cover object-center" />
              </div>
              <span className="absolute bottom-5 right-5 h-4 w-4 rounded-full border-4 border-[#0b0f14] bg-[#63d47f]" />
            </div>

            {orbitTags.map((tag, index) => (
              <div key={tag.label} data-orbit-tag className={`absolute ${tag.className} z-20 flex justify-center ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`} style={{ animationDelay: `${index * 0.35}s` }}>
                <span className="orbit-tag-float inline-flex max-w-full cursor-pointer items-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-medium leading-5 text-white shadow-lg shadow-blue-500/20 backdrop-blur-xl transition-transform duration-500 ease-out hover:scale-[1.06]">
                  {tag.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
