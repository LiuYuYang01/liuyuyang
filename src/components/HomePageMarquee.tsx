export function HomePageMarquee() {
  const items = ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Spring Boot', 'MySQL', 'Docker', 'Vue', 'Node.js', 'Electron'];

  return (
    <div className="overflow-hidden border-y border-white/10 bg-white/5 py-6">
      <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-6 whitespace-nowrap px-5 md:px-8">
        {[...items, ...items].map((item, index) => (
          <span key={`${item}-${index}`} className="text-2xl font-bold tracking-[-0.02em] text-white/60 md:text-[2.2rem]">
            {item} <span className="mx-6 text-[#3d9b8f]">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
