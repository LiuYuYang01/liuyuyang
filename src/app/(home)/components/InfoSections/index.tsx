import { getWallListAPI } from '@/api/wall';

import { Contact } from './Contact';
import { Location } from './Location';
import { OpenSource } from './OpenSource';
import { Path } from './Path';
import { Quote } from './Quote';
import { Skills } from './Skills';
import { Story } from './Story';
import { Wall } from './Wall';
// import { Works } from './Works';
import { Gallery } from './Gallery';

export async function InfoSections() {
  const wallRes = await getWallListAPI();
  const walls = Array.isArray(wallRes.data?.result) ? wallRes.data.result.slice(0, 42) : [];

  return (
    <>
      <Location />
      <Story />
      <Path />
      <OpenSource />
      <Gallery />
      {/* <Works /> */}
      <Skills />
      <Wall walls={walls} />
      <Quote />
      <Contact />
    </>
  );
}
