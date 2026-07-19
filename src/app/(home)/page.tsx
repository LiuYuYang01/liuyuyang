import { HomePageGallery } from '@/components/HomePageGallery';
import { HomePageHero } from '@/components/HomePageHero';
import { HomePageInfoSections } from '@/components/HomePageInfoSections';
import { HomePageMarquee } from '@/components/HomePageMarquee';
import { HomePageNav } from '@/components/HomePageNav';

function Page() {
  return (
    <main className="min-h-screen bg-[#0c1118] text-[#e8eef6]">
      <HomePageNav />
      <HomePageHero />
      <HomePageInfoSections />
      <HomePageMarquee />
      <HomePageGallery />
    </main>
  );
}

export default Page;
