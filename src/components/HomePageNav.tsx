import { FaBars } from 'react-icons/fa6';

export function HomePageNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0c1118]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="text-sm font-bold uppercase tracking-[0.22em] text-white">
          LIU <span className="text-[#3d9b8f]">YUYANG</span>
        </a>
        <nav className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.18em] text-white/65 md:flex">
          <a className="cursor-pointer transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:text-white" href="#location">
            坐标
          </a>
          <a className="cursor-pointer transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:text-white" href="#story">
            关于
          </a>
          <a className="cursor-pointer transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:text-white" href="#works">
            作品
          </a>
          <a className="cursor-pointer transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:text-white" href="#skills">
            技能
          </a>
          <a className="cursor-pointer transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:text-white" href="#wall">
            评价
          </a>
        </nav>
        <a href="#contact" className="hidden rounded-full border border-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white md:inline-flex">
          联系我
        </a>
        <button type="button" className="inline-flex h-11 w-11 cursor-pointer items-center justify-center md:hidden">
          <FaBars />
        </button>
      </div>
    </header>
  );
}
