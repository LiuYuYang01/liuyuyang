import Image from 'next/image';

import { SectionTitle } from '../../SectionTitle';

export function Path() {
  return (
    <section data-section className="px-4 py-20 md:px-8 md:py-28">
      <SectionTitle
        label="03 — Path"
        title={
          <>
            所谓：<em className="font-normal text-[#d7a35b]">“不谋全局者，不足谋一域”</em>
          </>
        }
      />
      <div className="mx-auto grid max-w-5xl gap-4 text-center text-xl leading-10 text-white/62 md:text-2xl">
        <p data-reveal>
          我认为只专注一个领域是无法做出一个 <span className="font-bold text-[#9fe8d0]">完整的项目</span>
        </p>
        <p data-reveal>因为如果只会前端那么做出来的项目是一个没有灵魂的项目</p>
        <p data-reveal>但只会后端连界面都看不到又能有什么意义呢</p>
        <p data-reveal>我想具备的是能够一个人完成整个项目的研发的能力</p>
        <p data-reveal>
          因此，我踏入了 <span className="font-bold text-[#9fe8d0]">全栈工程师</span> 的探索之路
        </p>
      </div>
      <div data-reveal data-parallax className="mx-auto mt-12 max-w-6xl overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04]">
        <Image src="https://bu.dusays.com/2025/08/03/688f2a4a19b12.jpg" alt="传智专修学院" width={1280} height={720} className="w-full object-cover" />
      </div>
    </section>
  );
}
