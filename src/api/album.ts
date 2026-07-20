import type { AlbumPhoto, AlbumPhotoPage } from '@/types/album';

const FRAME_API = 'https://frame-api.liuyuyang.net/api';
const ALBUM_ID = 38;

export const getAlbumPhotosAPI = async (page = 1, limit = 40) => {
  const res = await fetch(`${FRAME_API}/album/public/${ALBUM_ID}/photos?page=${page}&limit=${limit}`, {
    headers: { 'Content-Type': 'application/json' },
    cache: 'no-store',
  });

  return res.json() as Promise<ResponseData<AlbumPhotoPage>>;
};

/** 随机取图 */
export function pickRandomPhotos(photos: AlbumPhoto[], count: number) {
  const pool = [...photos];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, pool.length));
}
