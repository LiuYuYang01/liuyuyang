import Image from 'next/image';

const galleryImgs = ['https://bu.dusays.com/2025/08/09/689624f3698af.jpg', 'https://bu.dusays.com/2025/08/09/6896247e7aaf6.jpg', 'https://bu.dusays.com/2025/08/09/689623fe118af.jpg', 'https://bu.dusays.com/2025/08/09/6896246086c01.jpg', 'https://bu.dusays.com/2025/08/09/689624cac990f.jpg', 'https://bu.dusays.com/2025/08/09/6896247f92f1f.jpg', 'https://bu.dusays.com/2025/08/09/689624d0475a5.jpg', 'https://bu.dusays.com/2025/08/09/6896240e1153a.jpg', 'https://bu.dusays.com/2025/08/09/689624670f0f7.jpg', 'https://bu.dusays.com/2025/08/09/6896246546c88.jpg', 'https://bu.dusays.com/2025/08/09/689624592b4bf.jpg', 'https://bu.dusays.com/2025/08/09/6896245875d65.jpg', 'https://bu.dusays.com/2025/08/09/68962457e423c.jpg', 'https://bu.dusays.com/2025/08/09/689623fc681f2.jpg'];

export function HomePageGallery() {
  const tracks = [...galleryImgs, ...galleryImgs];

  return (
    <div className="mt-12 space-y-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      <div className="flex w-max gap-5 animate-[marquee_55s_linear_infinite]">
        {tracks.map((src, index) => (
          <Image key={`${src}-${index}`} src={src} alt={`ThriveX 界面 ${index + 1}`} width={320} height={200} className="h-[200px] w-[320px] rounded-xl border border-white/10 object-cover" />
        ))}
      </div>
      <div className="flex w-max gap-5 animate-[marquee_60s_linear_infinite_reverse]">
        {[...galleryImgs]
          .reverse()
          .concat([...galleryImgs].reverse())
          .map((src, index) => (
            <Image key={`${src}-r-${index}`} src={src} alt={`ThriveX 界面 ${index + 1}`} width={320} height={200} className="h-[200px] w-[320px] rounded-xl border border-white/10 object-cover" />
          ))}
      </div>
    </div>
  );
}
