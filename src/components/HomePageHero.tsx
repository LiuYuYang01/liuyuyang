import Image from 'next/image';
import { FaArrowRight, FaRegCircle } from 'react-icons/fa6';

const orbitTags = [
    { label: '🤖️ 数码科技爱好者', className: 'left-[2%] top-[8%] w-[42%]' },
    { label: '🔍 分享与热心帮助', className: 'right-[0%] top-[8%] w-[44%]' },
    { label: '💻 全栈开发工程师', className: 'left-[0%] top-[34%] w-[36%]' },
    { label: '源于热爱而发电 ✨', className: 'right-[4%] top-[34%] w-[34%]' },
    { label: '开源项目作者 🥳', className: 'left-[6%] bottom-[12%] w-[40%]' },
    { label: '热爱漫无边际 🎉', className: 'right-[4%] bottom-[12%] w-[34%]' },
] as const;

export function HomePageHero() {
    return (
        <section id="top" data-section className="relative overflow-hidden px-4 pb-10 pt-28 md:px-8 md:pb-16 md:pt-32">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(83,157,253,0.14),transparent_28%),radial-gradient(circle_at_80%_18%,rgba(215,163,91,0.12),transparent_24%),radial-gradient(circle_at_50%_85%,rgba(97,122,255,0.1),transparent_28%)]" />
            <div className="pointer-events-none absolute inset-0 opacity-[0.16] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:80px_80px]" />
            <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
                <div className="relative z-10">
                    <p data-hero-meta className="mb-5 text-[11px] font-semibold uppercase tracking-[0.34em] text-[#539dfd]">一个平凡的人</p>
                    <div className="overflow-hidden">
                        <h1 className="text-balance text-5xl font-black leading-[0.9] tracking-[-0.08em] text-white md:text-7xl lg:text-[7.5rem]">
                            <span data-hero-word className="block">👋 Hello,</span>
                            <span data-hero-word className="block text-[#f5efe6]">我叫</span>
                            <span data-hero-word className="block text-[#539dfd]">刘宇阳</span>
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
                        <a href="#works" className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#539dfd] px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#050608] shadow-[0_10px_30px_rgba(83,157,253,0.2)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_14px_34px_rgba(83,157,253,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#539dfd]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050608]">
                            继续了解 <FaArrowRight className="transition-transform duration-300 ease-out group-hover:translate-x-0.5" />
                        </a>
                        <a href="https://liuyuyang.net" target="_blank" rel="noreferrer" className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/4 px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.22em] text-white/82 shadow-[0_10px_30px_rgba(0,0,0,0.16)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:border-[#539dfd]/35 hover:bg-white/8 hover:text-white hover:shadow-[0_14px_34px_rgba(0,0,0,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#539dfd]/55 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050608]">
                            个人博客 <FaRegCircle className="transition-transform duration-300 ease-out group-hover:rotate-45" />
                        </a>
                        <a href="https://github.com/LiuYuYang01" target="_blank" rel="noreferrer" className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/4 px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.22em] text-white/82 shadow-[0_10px_30px_rgba(0,0,0,0.16)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:border-[#539dfd]/35 hover:bg-white/8 hover:text-white hover:shadow-[0_14px_34px_rgba(0,0,0,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#539dfd]/55 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050608]">
                            GitHub <FaRegCircle className="transition-transform duration-300 ease-out group-hover:rotate-45" />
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

                <div data-hero-visual data-parallax className="relative mx-auto flex w-full max-w-[560px] items-center justify-center py-8 lg:py-10">
                    <div className="absolute inset-0 rounded-full border border-white/6 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03),transparent_62%)]" />
                    <div className="absolute inset-x-[12%] top-1/2 h-px -translate-y-1/2 bg-white/8" />
                    <div className="absolute inset-y-[12%] left-1/2 w-px -translate-x-1/2 bg-white/8" />
                    <div className="relative flex h-[520px] w-full items-center justify-center md:h-[560px]">
                        <div data-orbit-avatar className="absolute z-10 h-[220px] w-[220px] cursor-pointer overflow-hidden rounded-full border border-white/12 bg-[#0b0f14] p-2 shadow-[0_24px_70px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-out hover:scale-[1.04] md:h-[250px] md:w-[250px]">
                            <div className="relative h-full w-full overflow-hidden rounded-full bg-white/5">
                                <Image src="https://q.qlogo.cn/g?b=qq&nk=3311118881&s=640" alt="刘宇阳头像" fill priority sizes="(min-width:1024px)250px,250px" className="object-cover object-center" />
                            </div>
                            <span className="absolute bottom-5 right-5 h-4 w-4 rounded-full border-4 border-[#0b0f14] bg-[#63d47f]" />
                        </div>

                        {orbitTags.map((tag, index) => (
                            <div
                                key={tag.label}
                                data-orbit-tag
                                className={`absolute ${tag.className} z-20 flex justify-center ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}
                                style={{ animationDelay: `${index * 0.35}s` }}
                            >
                                <span className="orbit-tag-float inline-flex max-w-full cursor-pointer items-center rounded-full border border-white/12 bg-[#20252f]/90 px-4 py-2 text-[11px] font-medium leading-5 text-white/82 shadow-[0_12px_40px_rgba(0,0,0,0.22)] backdrop-blur-md transition-transform duration-500 ease-out hover:scale-[1.06]">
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
