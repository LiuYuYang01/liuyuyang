import { SectionTitle } from '../../SectionTitle';

export function Location() {
  return (
    <section id="location" data-section className="px-4 py-20 md:px-8 md:py-28">
      <SectionTitle
        label="01 — Location"
        title={
          <>
            目前我在 <span className="text-[#9fe8d0]">浙江</span> <span className="text-[#d7a35b]">宁波</span> 从事前端开发工程师岗位
          </>
        }
      />
      <div data-reveal className="relative mx-auto h-[58vh] min-h-[420px] max-w-6xl overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04]">
        <div className="pointer-events-none absolute left-[62%] top-1/2 z-10 -translate-x-1/2 -translate-y-full text-center">
          <i className="mx-auto mb-2 block h-3.5 w-3.5 rotate-[-45deg] rounded-[50%_50%_50%_0] bg-[#9fe8d0] shadow-[0_0_0_6px_rgba(159,232,208,0.18)]" />
          <span className="rounded-full bg-[#050608]/85 px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] text-white">Ningbo · 宁波</span>
        </div>
        <iframe title="宁波地图" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.openstreetmap.org/export/embed.html?bbox=121.35%2C29.70%2C122.15%2C30.15&amp;layer=mapnik&amp;marker=29.922533%2C121.853829" className="h-full w-full border-0 grayscale-[0.55] brightness-[0.72] contrast-[1.12]" />
      </div>
    </section>
  );
}
