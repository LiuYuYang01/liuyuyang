import { getMilestoneListAPI } from '@/api/milestone';
import { getWallListAPI } from '@/api/wall';

import { Freedom } from './Freedom';
import { Gallery } from './Gallery';
import { Location } from './Location';
import { Milestone } from './Milestone';
import { OpenSource } from './OpenSource';
import { PhotoWall } from './PhotoWall';
import { ALBUM_PHOTOS, pickRandomPhotos } from './PhotoWall/photos';
import { Quote } from './Quote';
// import { Skills } from './Skills';
import { Sponsor } from './Sponsor';
import { Story } from './Story';
import { Wall } from './Wall';
// import { Works } from './Works';

const PHOTO_WALL_COUNT = 14;

export async function InfoSections() {
  const [wallRes, milestoneRes] = await Promise.all([getWallListAPI(), getMilestoneListAPI()]);
  const walls = Array.isArray(wallRes.data?.result) ? wallRes.data.result.slice(0, 42) : [];
  const milestones = Array.isArray(milestoneRes.data?.result) ? milestoneRes.data.result : [];
  const photos = pickRandomPhotos(ALBUM_PHOTOS, PHOTO_WALL_COUNT);

  return (
    <>
      <Location />
      <Story />
      <Freedom />
      <PhotoWall photos={photos} />
      <OpenSource />
      <Gallery />
      {/* <Works /> */}
      {/* <Skills /> */}
      <Sponsor />
      <Wall walls={walls} />
      <Quote />
      <Milestone milestones={milestones} />
    </>
  );
}
