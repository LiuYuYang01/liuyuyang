import { useEffect } from 'react';
import { Hero } from './components/Hero';
import { BrowseNavigation } from './components/BrowseNavigation';
import { InfoSections } from './components/InfoSections';
import { Motion } from './components/Motion';

export default function Home() {
  useEffect(() => {
    const anchor = document.getElementById(window.location.hash.slice(1));
    anchor?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <main id="home-content" className="min-h-screen overflow-clip bg-[#050608] text-[#f4f0e8] selection:bg-[#b7ffe8] selection:text-[#050608]">
      <BrowseNavigation />
      <Motion>
        <div className="relative isolate overflow-clip">
          <Hero />
        </div>
        <InfoSections />
      </Motion>
    </main>
  );
}
