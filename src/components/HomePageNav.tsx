import { FaBarsStaggered } from 'react-icons/fa6';

const navItems = [
  ['坐标', '#location'],
  ['关于', '#story'],
  ['作品', '#works'],
  ['技能', '#skills'],
  ['评价', '#wall'],
] as const;

export function HomePageNav() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 py-4 md:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-[#050608]/62 px-4 py-3 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl md:px-6">
        <a href="#top" className="cursor-pointer text-[11px] font-black uppercase tracking-[0.28em] text-white">
          LIU <span className="text-[#9fe8d0]">YUYANG</span>
        </a>
        <nav className="hidden items-center gap-7 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/48 md:flex">
          {navItems.map(([label, href]) => (
            <a key={label} href={href} className="cursor-pointer hover:text-white focus-visible:outline-none focus-visible:text-white">
              {label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="hidden cursor-pointer rounded-full border border-white/15 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/80 hover:text-white md:inline-flex">
          联系我
        </a>
        <button type="button" aria-label="打开导航" className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 text-white md:hidden">
          <FaBarsStaggered />
        </button>
      </div>
    </header>
  );
}
