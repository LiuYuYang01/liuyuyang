import { FaEnvelope, FaLink } from 'react-icons/fa6';

export function Contact() {
  return (
    <section id="contact" data-section className="px-4 pb-20 md:px-8 md:pb-28">
      <div className="mx-auto grid max-w-7xl gap-10 rounded-[30px] border border-white/10 bg-[radial-gradient(circle_at_80%_20%,rgba(159,232,208,0.12),transparent_26%),radial-gradient(circle_at_15%_85%,rgba(215,163,91,0.08),transparent_28%),rgba(255,255,255,0.03)] p-7 md:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:p-14">
        <div>
          <p data-section-title className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#9fe8d0]">
            09 — Contact
          </p>
          <h2 data-section-title className="mt-4 text-4xl font-black leading-[1.12] tracking-[-0.06em] text-white md:text-6xl">
            有想法？
            <br />
            一起聊聊。
          </h2>
          <p data-reveal className="mt-4 max-w-xl text-sm leading-7 text-white/58 md:text-base md:leading-8">
            无论是开源协作、技术交流，还是项目机会，欢迎随时敲门。
          </p>
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <a href="mailto:liuyuyang1024@yeah.net" className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#539dfd] px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#050608] transition-transform duration-300 ease-out hover:-translate-y-0.5">
              发送邮件 <FaEnvelope />
            </a>
            <a href="https://my.liuyuyang.net" target="_blank" rel="noreferrer" className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/4 px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.22em] text-white/80 hover:text-white">
              打开原站 <FaLink />
            </a>
          </div>
        </div>
        <div data-reveal className="flex flex-col gap-3">
          {[
            ['GitHub', 'LiuYuYang01', 'https://github.com/LiuYuYang01'],
            ['Blog', 'liuyuyang.net', 'https://liuyuyang.net'],
            ['Docs', 'ThriveX 文档', 'https://docs.liuyuyang.net/'],
            ['Email', 'liuyuyang1024@yeah.net', 'mailto:liuyuyang1024@yeah.net'],
          ].map(([name, value, href]) => (
            <a key={name} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex cursor-pointer items-center justify-between border-b border-white/10 py-4 text-sm font-medium text-white/80 hover:text-[#9fe8d0]">
              <span>{name}</span>
              <span className="text-xs uppercase tracking-[0.12em] text-white/40">{value}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
