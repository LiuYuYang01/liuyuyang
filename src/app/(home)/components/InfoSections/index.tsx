import { getMilestoneListAPI } from '@/api/milestone';
import { getWallListAPI } from '@/api/wall';

import { Freedom } from './Freedom';
import { Gallery } from './Gallery';
import { Location } from './Location';
import { Milestone } from './Milestone';
import { OpenSource } from './OpenSource';
import { Quote } from './Quote';
// import { Skills } from './Skills';
import { Story } from './Story';
import { Wall } from './Wall';
// import { Works } from './Works';

export async function InfoSections() {
  const [wallRes, milestoneRes] = await Promise.all([getWallListAPI(), getMilestoneListAPI()]);
  const walls = Array.isArray(wallRes.data?.result) ? wallRes.data.result.slice(0, 42) : [];
  const milestones = Array.isArray(milestoneRes.data?.result) ? milestoneRes.data.result : [];

  return (
    <>
      <Location />
      <Story />
      <Freedom />
      <OpenSource />
      <Gallery />
      {/* <Works /> */}
      {/* <Skills /> */}
      <Milestone milestones={milestones} />
      <Wall walls={walls} />
      <Quote />
    </>
  );
}
