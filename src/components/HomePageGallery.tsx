import Image from 'next/image';

const galleryImgs = ['https://bu.dusays.com/2025/08/09/689624f3698af.jpg', 'https://bu.dusays.com/2025/08/09/6896247e7aaf6.jpg', 'https://bu.dusays.com/2025/08/09/689623fe118af.jpg', 'https://bu.dusays.com/2025/08/09/6896246086c01.jpg', 'https://bu.dusays.com/2025/08/09/689624cac990f.jpg', 'https://bu.dusays.com/2025/08/09/6896247f92f1f.jpg', 'https://bu.dusays.com/2025/08/09/689624d0475a5.jpg', 'https://bu.dusays.com/2025/08/09/6896240e1153a.jpg'];

export function HomePageGallery() {
  const topRow = [...galleryImgs, ...galleryImgs];
  const bottomRow = [...galleryImgs].reverse().concat([...galleryImgs].reverse());

  return (
    <section id="studio" data-section className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto mb-10 grid max-w-7xl gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <div>
          <p data-section-title className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#9fe8d0]">
            Studio / Selected Frames
          </p>
          <h2 data-section-title className="mt-4 max-w-2xl text-4xl font-black leading-[0.92] tracking-[-0.06em] text-white md:text-6xl">
            把视觉气质做成可以被记住的第一印象。
          </h2>
        </div>
        <p data-reveal className="max-w-2xl text-sm leading-7 text-white/58 md:justify-self-end md:text-right md:text-base md:leading-8">
          这里展示的是更偏品牌官网与作品集的视觉片段。图片不追求堆满，而是通过比例、裁切、移动和节奏让内容自己发声。
        </p>
      </div>
      <div className="space-y-4 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]">
        <div className="flex w-max gap-4">
          {topRow.map((src, index) => (
            <div key={`${src}-${index}`} data-reveal data-parallax className="relative h-[220px] w-[320px] overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.04] md:h-[260px] md:w-[380px]">
              <Image src={src} alt={`ThriveX 界面 ${index + 1}`} fill sizes="(min-width: 1024px) 380px, 320px" className="object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,8,0.02),rgba(5,6,8,0.32))]" />
            </div>
          ))}
        </div>
        <div className="flex w-max gap-4">
          {bottomRow.map((src, index) => (
            <div key={`${src}-r-${index}`} data-reveal className="relative h-[180px] w-[280px] overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.04] md:h-[220px] md:w-[340px]">
              <Image src={src} alt={`ThriveX 界面 ${index + 1}`} fill sizes="(min-width: 1024px) 340px, 280px" className="object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,8,0.08),rgba(5,6,8,0.34))]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
