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
