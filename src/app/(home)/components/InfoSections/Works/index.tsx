import Image from 'next/image';

import { SectionTitle } from '../../SectionTitle';

const projects = [
  ['https://github.com/LiuYuYang01/ThriveX-Admin', 'https://bu.dusays.com/2025/08/29/68b16f22981d4.jpg', 'ThriveX 博客管理系统 · 控制端（新版）', 'Next.js Admin · GitHub'],
  ['https://github.com/LiuYuYang01/ThriveX-Blog', 'https://bu.dusays.com/2025/08/09/689624f3698af.jpg', 'ThriveX 博客管理系统 · 前端', 'Next.js + Tailwind · GitHub'],
  ['https://github.com/LiuYuYang01/Thrive-Admin', 'https://bu.dusays.com/2024/09/17/66e96ca781d49.png', 'ThriveX 博客管理系统 · 控制端（旧版）', '早期版本归档'],
  ['https://liuyuyang.net', 'https://bu.dusays.com/2024/09/18/66ea606eb5aa1.png', '云上校园项目 · 用户端', '小程序 + Egg.js'],
  ['https://liuyuyang.net', 'https://bu.dusays.com/2024/09/18/66ea605d89df7.png', '云上校园项目 · 控制端', '上海市计算机应用能力大赛三等奖'],
] as const;

export function Works() {
  return (
    <section id="works" data-section className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionTitle
          label="05 — Works"
          title={
            <>
              我的作品<em className="font-normal text-[#d7a35b]">.</em>
            </>
          }
          description={
            <>
              来自{' '}
              <a className="cursor-pointer text-[#9fe8d0] hover:text-white focus-visible:outline-none focus-visible:text-white" href="https://my.liuyuyang.net" target="_blank" rel="noreferrer">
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
          <a key={title} href={href} target="_blank" rel="noreferrer" data-reveal className="group cursor-pointer overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.04] transition-transform duration-500 ease-out hover:-translate-y-1.5">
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
  );
}
