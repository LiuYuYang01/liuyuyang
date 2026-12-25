import { Request } from '@/utils/request';
import type { Wall } from '@/types/wall';

export const getWallListAPI = async (signal: AbortSignal) => {
    const { data } = await Request<Paginate<Wall[]>>('GET', '/wall/cate/2', { signal });
    return Array.isArray(data?.result) ? data.result.slice(0, 42) : [];
};
