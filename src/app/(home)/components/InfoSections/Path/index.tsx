import { SectionTitle } from '../../SectionTitle';

export function Path() {
  return (
    <section data-section className="px-4 py-20 md:px-8 md:py-28">
      <SectionTitle
        label="03 — Path"
        title={
          <>
            所谓：
            <br />
            <em className="font-normal text-[#d7a35b]">“不谋全局者，不足谋一域”</em>
          </>
        }
      />
      <div
        data-reveal
        className="mx-auto max-w-2xl text-center text-base leading-[1.9] text-white/55 md:text-lg md:leading-[2]"
      >
        <p>
          我认为只专注一个领域是无法做出一个
          <span className="mx-1 font-semibold text-[#f5efe6]">完整的项目</span>
          。因为如果只会前端，做出来的项目是一个没有灵魂的项目；但只会后端，连界面都看不到又能有什么意义呢。我想具备的是能够一个人完成整个项目研发的能力，因此踏入了
          <span className="mx-1 font-semibold text-[#d7a35b]">全栈工程师</span>
          的探索之路。
        </p>
      </div>
    </section>
  );
}
