import { Request } from '@/utils/request';
import type { Milestone } from '@/types/milestone';

export const getMilestoneListAPI = async (signal: AbortSignal) => {
  const { data } = await Request<Paginate<Milestone[]>>('GET', '/milestone', { signal });
  return Array.isArray(data?.result) ? data.result : [];
};
