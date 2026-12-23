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
          <ul data-reveal className={`grid gap-4 ${articles.length > 1 ? 'lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]' : 'max-w-2xl'}`}>
            {articles.map((article, index) => {
              const featured = index === 0;
              const date = new Date(article.publishedAt);

              return (
                <li key={article.id} className={featured && articles.length > 2 ? 'lg:row-span-2' : undefined}>
                  <a
                    href={`${BLOG_URL}/article/${article.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className={`group relative flex h-full cursor-pointer overflow-hidden rounded-2xl border border-white/12 bg-[#101013] hover:border-[#d7a35b]/55 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d7a35b] ${featured ? 'flex-col' : 'min-h-36 flex-row-reverse items-center gap-3 pr-4 sm:gap-5 sm:pr-5'}`}
                  >
                    {article.cover ? (
                      <div className={`relative shrink-0 overflow-hidden bg-[#1d1b19] ${featured ? 'aspect-[2.15] w-full border-b border-white/10' : 'aspect-square w-20 rounded-lg border border-white/10 sm:w-28'}`}>
                        <ArticleCover
                          src={article.cover}
                          sizes={featured ? '(min-width: 1280px) 640px, (min-width: 1024px) 54vw, 92vw' : '(min-width: 640px) 112px, 80px'}
                        />
                      </div>
                    ) : null}
                    <div className={`relative min-w-0 flex-1 ${featured ? 'px-5 py-6 sm:px-7' : 'py-4 pl-4 sm:pl-5'}`}>
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <time dateTime={date.toISOString()} className="font-mono text-xs tracking-[0.1em] text-[#ebbb78]">
                          {dateFormat.format(date).replaceAll('/', '.')}
                        </time>
                        <FiArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-[#b8b0a4] group-hover:text-[#ebbb78]" />
                      </div>
                      <h3 className={`line-clamp-2 text-balance leading-snug font-semibold text-[#f5efe6] ${featured ? 'text-2xl md:text-3xl' : 'text-lg sm:text-xl'}`}>
                        {article.title}
                      </h3>
                      {article.description ? <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#c1b9ae]">{article.description}</p> : null}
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
