export function HomePageMarquee() {
  const items = ['Identity Systems', 'AI Visuals', 'Creative Direction', 'Motion Design', 'Brand Story', 'Design Systems', 'ScrollTrigger', 'React Bits'];

  return (
    <div className="border-y border-white/10 bg-white/[0.03] py-5">
      <div className="flex w-max animate-[marquee_34s_linear_infinite] gap-8 whitespace-nowrap px-4 md:px-8">
        {[...items, ...items].map((item, index) => (
          <span key={`${item}-${index}`} className="text-2xl font-black uppercase tracking-[-0.05em] text-white/48 md:text-4xl">
            {item} <span className="mx-6 text-[#9fe8d0]">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
