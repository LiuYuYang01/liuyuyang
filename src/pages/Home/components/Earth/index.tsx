export function Earth() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-svh overflow-hidden bg-[#050608] lg:h-full">
      <div data-parallax className="absolute inset-[-8%]">
        <video
          src="/videos/opensource.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="hero-earth-video h-full w-full object-cover object-[50%_60%]"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#050608c9,transparent_78%),linear-gradient(180deg,#0506088c,transparent_38%,#05060825_70%,#050608)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_32%,#0506088c_100%)]" />
      <div className="absolute -left-1/4 top-0 h-[55%] w-[70%] bg-[radial-gradient(ellipse_at_center,#9fe8d02b,transparent_65%)]" />
      <div className="absolute -right-1/5 bottom-1/5 h-[48%] w-[55%] bg-[radial-gradient(ellipse_at_center,#d7a35b19,transparent_68%)]" />
    </div>
  );
}
