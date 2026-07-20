import Image from 'next/image';

import { SectionTitle } from '../../SectionTitle';

export function OpenSource() {
  return (
    <section data-section className="px-4 py-20 md:px-8 md:py-28 bg-[#0d1018]">
      <SectionTitle
        label="04 — Open Source"
        title={
          <>
            对了，我还有一个 <em className="font-normal text-[#d7a35b]">身份</em>
          </>
        }
      />
      <div className="mx-auto grid max-w-5xl gap-4 overflow-visible text-center text-xl leading-[1.8] text-white/62 md:text-2xl">
        <p data-reveal className="overflow-visible py-1">
          我还是一名 <span className="font-bold text-[#9fe8d0]">开源项目作者</span>
        </p>
      </div>
      <div data-reveal data-parallax className="mx-auto mt-12 max-w-6xl overflow-hidden">
        <Image src="https://bu.dusays.com/2025/08/03/688e4b8493c3f.jpg" alt="开源项目 ThriveX" width={1280} height={720} className="w-full object-cover" />
      </div>
    </section>
  );
}
