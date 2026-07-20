import { Hero } from './components/Hero';
import { InfoSections } from './components/InfoSections';
import { Motion } from './components/Motion';

function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050608] text-[#f4f0e8] selection:bg-[#b7ffe8] selection:text-[#050608]">
      <Motion>
        <Hero />
        <InfoSections />
      </Motion>
    </main>
  );
}

export default Page;
