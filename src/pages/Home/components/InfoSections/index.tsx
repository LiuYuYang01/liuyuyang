import { useEffect, useState } from 'react';
import { getRecentArticlesAPI } from '@/api/article';
import { getMilestoneListAPI } from '@/api/milestone';
import { getWallListAPI } from '@/api/wall';
import type { RecentArticle } from '@/types/article';
import type { Milestone as MilestoneEvent } from '@/types/milestone';
import type { Wall as WallMessage } from '@/types/wall';

import { Freedom } from './Freedom';
import { Gallery } from './Gallery';
import { Location } from './Location';
import { Milestone } from './Milestone';
import { PhotoWall } from './PhotoWall';
import { ALBUM_PHOTOS, pickRandomPhotos } from './PhotoWall/photos';
import { Quote } from './Quote';
import { RecentArticles } from './RecentArticles';
// import { Skills } from './Skills';
import { Sponsor } from './Sponsor';
import { Story } from './Story';
import { Wall } from './Wall';
// import { Works } from './Works';

const PHOTO_WALL_COUNT = 14;

export function InfoSections() {
  const [walls, setWalls] = useState<WallMessage[]>();
  const [milestones, setMilestones] = useState<MilestoneEvent[]>();
  const [articles, setArticles] = useState<RecentArticle[]>();
  const [photos] = useState(() => pickRandomPhotos(ALBUM_PHOTOS, PHOTO_WALL_COUNT));

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    function load<T>(request: Promise<T[]>, setData: (data: T[]) => void) {
      const finish = (data: T[]) => {
        if (!signal.aborted) setData(data);
      };
      void request.then(finish, () => finish([]));
    }

    load(getWallListAPI(signal), setWalls);
    load(getMilestoneListAPI(signal), setMilestones);
    load(getRecentArticlesAPI(signal), setArticles);

    return () => controller.abort();
  }, []);

  return (
    <>
      <Story />
      <Gallery />
      <Location />
      <Freedom />
      <PhotoWall photos={photos} />
      {/* <Works /> */}
      {/* <Skills /> */}
      <Sponsor />
      <RecentArticles articles={articles} />
      <Wall walls={walls} />
      <Milestone milestones={milestones} />
      <Quote />
    </>
  );
}
