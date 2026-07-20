import { Request } from '@/utils/request';
import type { Milestone } from '@/types/milestone';

export const getMilestoneListAPI = async () => {
  return await Request<Paginate<Milestone[]>>('GET', '/milestone');
};
