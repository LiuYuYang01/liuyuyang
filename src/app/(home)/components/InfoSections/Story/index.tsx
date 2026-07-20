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
      <div className="mx-auto grid max-w-5xl gap-4 text-center text-xl leading-10 text-white/62 md:text-2xl">
        <p data-reveal>
          对于很多人来说写代码是一件 <span className="font-bold text-[#f07178]">痛苦不堪</span> 的事情
        </p>
        <p data-reveal>
          而我不一样，这正是我的 <span className="font-bold text-[#d7a35b]">爱好</span>
        </p>
        <p data-reveal>每天工作做着自己喜欢的事情还那么挣钱</p>
        <p data-reveal>
          简直占据了 <span className="font-bold text-[#9fe8d0]">天时地利人和</span>
        </p>
      </div>
    </section>
  );
}
