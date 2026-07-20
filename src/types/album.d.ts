export interface AlbumPhoto {
  id: number;
  name: string;
  description: string | null;
  url: string;
  size: number;
  width: number;
  height: number;
  type: string;
  hash: string;
  is_featured: boolean;
  create_time: string;
  original_url: string;
}

export interface AlbumPhotoPage {
  page: number;
  size: number;
  pages: number;
  prev: boolean;
  next: boolean;
  total: number;
  result: AlbumPhoto[];
}
