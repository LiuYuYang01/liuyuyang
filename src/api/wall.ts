import { Request } from '@/utils/request';
import type { Wall } from '@/types/wall';

export const getWallListAPI = async () => {
    return await Request<Paginate<Wall[]>>('GET', '/wall/cate/2');
};
