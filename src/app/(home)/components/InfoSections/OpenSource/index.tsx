const VIDEO_SRC =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260613_180732_a54afbf6-b30d-470e-861f-669871f09f67.mp4';

const SIGNALS = [
  'ThriveX',
  'Open Source',
  'GitHub',
  '全栈博客',
  '社区驱动',
  '独立创造',
  'Next.js',
  'TypeScript',
] as const;

export function OpenSource() {
  const track = [...SIGNALS, ...SIGNALS];

  return (
    <section id="open-source" data-section className="relative min-h-[100svh] overflow-hidden">
      <div data-parallax className="absolute inset-[-8%] will-change-transform">
        <video
          src={VIDEO_SRC}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="开源创作氛围"
          className="opensource-video h-full w-full object-cover"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,8,0.72)_0%,rgba(5,6,8,0.28)_36%,rgba(5,6,8,0.62)_72%,rgba(5,6,8,0.96)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_24%,rgba(5,6,8,0.68)_100%)]" />
      <div className="pointer-events-none absolute -left-1/4 top-0 h-[55%] w-[70%] bg-[radial-gradient(ellipse_at_center,rgba(159,232,208,0.2),transparent_65%)]" />
      <div className="pointer-events-none absolute -right-1/5 bottom-1/5 h-[48%] w-[55%] bg-[radial-gradient(ellipse_at_center,rgba(215,163,91,0.14),transparent_68%)]" />

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-start px-4 pb-10 pt-[38.2svh] md:px-8 md:pb-14">
        <div className="mx-auto w-full max-w-7xl">
          <p data-section-title className="mb-5 text-[11px] font-semibold uppercase tracking-[0.34em] text-[#9fe8d0]">
            04 — Open Source
          </p>

          <h2
            data-section-title
            className="max-w-5xl text-balance text-5xl font-black leading-[1.05] tracking-[-0.06em] text-white md:text-7xl lg:text-[6.5rem]"
          >
            对了，我还有一个{' '}
            <em className="font-normal not-italic text-[#d7a35b]">身份</em>
            <br />
            我是一名{' '}
            <em className="font-normal not-italic text-[#9fe8d0]">开源项目作者</em>
          </h2>

          <p
            data-reveal
            className="mt-6 max-w-xl text-sm leading-7 text-white/70 md:text-base md:leading-8"
          >
            从零构建 ThriveX —— 把热爱写进代码，把作品交还给社区。
          </p>
        </div>
      </div>
    </section>
  );
}
