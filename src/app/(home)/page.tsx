import { HomePageGallery } from '@/components/HomePageGallery';
import { HomePageHero } from '@/components/HomePageHero';
import { HomePageInfoSections } from '@/components/HomePageInfoSections';
import { HomePageMarquee } from '@/components/HomePageMarquee';
import { HomePageMotion } from '@/components/HomePageMotion';
import { HomePageNav } from '@/components/HomePageNav';

function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050608] text-[#f4f0e8] selection:bg-[#b7ffe8] selection:text-[#050608]">
      <HomePageMotion>
        <div data-opening className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#050608] px-6 py-7 [clip-path:inset(0%_0%_0%_0%)] md:px-10 md:py-9">
          <div data-opening-copy className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.28em] text-white/45">
            <span>Opening System</span>
            <span>Portfolio / 2026</span>
          </div>
          <div className="space-y-3">
            <div data-opening-line className="h-px bg-white/80" />
            <div data-opening-line className="h-px bg-[#9fe8d0]/70" />
            <div data-opening-line className="h-px bg-[#d7a35b]/60" />
          </div>
          <p data-opening-title className="max-w-xl text-3xl font-black uppercase leading-none tracking-[-0.08em] text-white md:text-7xl">
            Liu Yuyang
            <br />
            Design Intelligence
          </p>
        </div>
        <HomePageNav />
        <HomePageHero />
        <HomePageInfoSections />
        <HomePageMarquee />
        <HomePageGallery />
      </HomePageMotion>
    </main>
  );
}

export default Page;
