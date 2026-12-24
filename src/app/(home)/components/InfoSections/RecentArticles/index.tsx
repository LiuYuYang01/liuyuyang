import { FiArrowUpRight } from 'react-icons/fi';

import type { RecentArticle } from '@/types/article';

import { ArticleCover } from './components/ArticleCover';

const BLOG_URL = 'https://liuyuyang.net';
const dateFormat = new Intl.DateTimeFormat('zh-CN', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function RecentArticles({ articles }: { articles: RecentArticle[] }) {
  return (
    <section id="recent-articles" data-section aria-labelledby="recent-articles-title" className="relative isolate px-5 py-20 sm:px-8 md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_18%_32%,#d7a35b10,transparent_52%)]" />

      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/12 pb-6 sm:mb-10">
          <h2 id="recent-articles-title" data-section-title className="text-4xl leading-tight font-black tracking-[-0.05em] text-[#f5efe6] md:text-6xl">
            最近<em className="font-normal text-[#d7a35b] not-italic">写了什么</em>
          </h2>
          <a
            href={BLOG_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-sm text-sm text-[#ebbb78] hover:text-[#f5efe6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d7a35b]"
          >
            全部文章 <FiArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </header>

        {articles.length ? (
          <ul data-reveal-group className={`grid gap-4 lg:gap-6 ${articles.length > 1 ? 'lg:grid-cols-2' : 'max-w-2xl'}`}>
            {articles.map((article, index) => {
              const featured = index === 0;
              const coverOnLeft = index % 2 === 1;
              const date = new Date(article.publishedAt);

              return (
                <li key={article.id} className={featured && articles.length > 2 ? 'lg:row-span-2' : undefined}>
                  <a
                    href={`${BLOG_URL}/article/${article.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className={`group relative isolate flex h-full cursor-pointer overflow-hidden rounded-2xl border border-white/12 bg-[#101013] hover:border-[#d7a35b]/55 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d7a35b] ${featured ? 'min-h-72 items-end' : `min-h-40 bg-[radial-gradient(ellipse_at_center,#d7a35b26,transparent)] lg:min-h-44 ${coverOnLeft ? '' : 'flex-row-reverse'}`}`}
                  >
                    {article.cover && (
                      <div className={featured
                        ? 'absolute inset-0 -z-10'
                        : `relative w-[36%] shrink-0 sm:w-[45%] ${coverOnLeft ? '[clip-path:polygon(0_0,100%_0,89%_100%,0_100%)]' : '[clip-path:polygon(11%_0,100%_0,100%_100%,0_100%)]'}`}
                      >
                        <ArticleCover src={article.cover} sizes={featured ? '(min-width: 1216px) 564px, (min-width: 1024px) 47vw, 92vw' : '(min-width: 1216px) 254px, (min-width: 1024px) 22vw, (min-width: 640px) 43vw, 34vw'} />
                        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${featured ? 'bg-linear-to-t from-[#101013] via-[#101013]/60 to-black/5' : 'bg-black/15'}`} />
                      </div>
                    )}
                    <div className={`relative flex min-w-0 flex-1 flex-col ${featured ? 'p-5 sm:p-8' : 'justify-between gap-2 px-4 py-4 sm:px-6'}`}>
                      <div className={featured ? 'mb-3' : `order-last flex ${coverOnLeft ? 'justify-end' : ''}`}>
                        <time dateTime={date.toISOString()} className="inline-flex rounded-full bg-white/12 px-2.5 py-1 font-mono text-xs leading-none tracking-wider text-[#ebbb78]">
                          {dateFormat.format(date).replaceAll('/', '.')}
                        </time>
                      </div>
                      <h3 className={`leading-snug font-semibold text-[#f5efe6] ${featured ? 'line-clamp-2 text-2xl text-balance md:text-3xl' : 'line-clamp-2 text-base sm:line-clamp-1 sm:text-xl'}`}>
                        {article.title}
                      </h3>
                      {article.description && <p className={`line-clamp-2 text-sm leading-relaxed text-[#c1b9ae] ${featured ? 'mt-2' : 'sm:indent-8'}`}>{article.description}</p>}
                      {featured && (
                        <span className="mt-4 inline-flex items-center gap-1 self-start text-sm font-semibold text-[#f5efe6] group-hover:text-[#ebbb78]">
                          阅读全文 <FiArrowUpRight aria-hidden="true" className="size-4" />
                        </span>
                      )}
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
        ) : (
          <p data-reveal className="text-sm text-[#c1b9ae]">暂时无法显示最近文章。</p>
        )}
      </div>
    </section>
  );
}
