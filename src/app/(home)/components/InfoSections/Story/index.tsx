import { SectionTitle } from '../../SectionTitle';

export function Story() {
  return (
    <section id="story" data-section className="px-4 py-20 md:px-8 md:py-28">
      <SectionTitle
        label="02 — Why"
        title={
          <>
            “热爱” 是所有的
            <br />
            <em className="font-normal text-[#d7a35b]">理由与解释</em>
          </>
        }
      />
      <div
        data-reveal
        className="mx-auto max-w-2xl text-center text-base leading-[1.9] text-white/55 md:text-lg md:leading-[2]"
      >
        <p>
          对于很多人来说写代码是一件
          <span className="mx-1 font-semibold text-[#f5efe6]">痛苦不堪</span>
          的事情，而我不一样，这正是我的
          <span className="mx-1 font-semibold text-[#d7a35b]">爱好</span>
          。每天工作做着自己喜欢的事情还那么挣钱，简直占据了
          <span className="mx-1 font-semibold text-[#f5efe6]">天时地利人和</span>
          。
        </p>
      </div>
    </section>
  );
}
