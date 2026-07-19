export function HomePageSectionTitle({ label, title, description }: { label: string; title: React.ReactNode; description?: React.ReactNode }) {
  return (
    <div className="mx-auto mb-12 max-w-4xl text-center">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#3d9b8f]">{label}</p>
      <h2 className="mx-auto max-w-4xl text-balance text-4xl font-bold leading-tight tracking-[-0.03em] text-[#e8eef6] md:text-6xl">{title}</h2>
      {description ? <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/65 md:text-lg">{description}</p> : null}
    </div>
  );
}
