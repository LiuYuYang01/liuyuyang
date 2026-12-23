import type { ArticleSummary, RecentArticle } from '@/types/article';
import { Request } from '@/utils/request';

const RECENT_ARTICLES_COUNT = 3;

export async function getRecentArticlesAPI(): Promise<RecentArticle[]> {
  try {
    const { data } = await Request<Paginate<ArticleSummary[]>>('GET', '/article', {
      params: { pageNum: 1, pageSize: 12 },
      revalidate: 900,
      signal: AbortSignal.timeout(3000),
    });
    if (!Array.isArray(data?.result)) return [];

    return data.result
      .flatMap((item): RecentArticle[] => {
        if (!Number.isSafeInteger(item?.id) || item.id < 1 || item.config?.isEncrypt || typeof item.title !== 'string') return [];

        const title = item.title.trim();
        const publishedAt = new Date(Number(item.createTime)).getTime();
        if (!title || !Number.isFinite(publishedAt) || publishedAt <= 0) return [];

        const cover = typeof item.cover === 'string' ? item.cover.trim() : '';
        return [{
          id: item.id,
          title,
          description: typeof item.description === 'string' ? item.description.trim() : '',
          cover: cover && /^https?:\/\//i.test(cover) && URL.canParse(cover) ? cover : undefined,
          publishedAt,
        }];
      })
      .sort((a, b) => b.publishedAt - a.publishedAt || b.id - a.id)
      .slice(0, RECENT_ARTICLES_COUNT);
  } catch {
    return [];
  }
}
