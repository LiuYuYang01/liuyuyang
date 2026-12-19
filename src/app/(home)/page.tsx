import { Hero } from './components/Hero';
import { InfoSections } from './components/InfoSections';
import { Location } from './components/InfoSections/Location';
import { Motion } from './components/Motion';

function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050608] text-[#f4f0e8] selection:bg-[#b7ffe8] selection:text-[#050608]">
      <Motion>
        <div data-earth-to-location className="relative isolate overflow-clip">
          <Hero />
          <Location />
        </div>
        <InfoSections />
      </Motion>
    </main>
  );
}

export default Page;
