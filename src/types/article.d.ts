export interface ArticleSummary {
  id: number;
  title: string;
  description?: string | null;
  cover?: string | null;
  createTime: number | string;
  config?: { isEncrypt?: boolean };
}

export interface RecentArticle {
  id: number;
  title: string;
  description: string;
  cover?: string;
  publishedAt: number;
}
