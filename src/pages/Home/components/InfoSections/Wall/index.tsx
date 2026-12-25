import { useState } from 'react';
import { FiPause, FiPlay } from 'react-icons/fi';

import type { Wall } from '@/types/wall';

import { SectionTitle } from '../../SectionTitle';

const wallTrackConfig = [
  { duration: 42, reverse: false },
  { duration: 50, reverse: true },
  { duration: 38, reverse: false },
  { duration: 46, reverse: true },
  { duration: 44, reverse: false },
  { duration: 52, reverse: true },
  { duration: 40, reverse: false },
] as const;

const getWallRows = (walls: Wall[]) => wallTrackConfig.map((_, rowIndex) => walls.filter((_, itemIndex) => itemIndex % wallTrackConfig.length === rowIndex));

const padWallRow = (row: Wall[], minCount = 8) => {
  if (!row.length) return [];
  const padded = [...row];
  while (padded.length < minCount) padded.push(...row);
  return padded;
};

export function Wall({ walls }: { walls?: Wall[] }) {
  const [paused, setPaused] = useState(false);
  const wallRows = getWallRows(walls ?? []);

  return (
    <section id="wall" data-section className="px-4 py-20 md:px-8 md:py-28">
      <SectionTitle
        title={
          <>
            一些<em className="font-normal text-[#d7a35b]">留言</em>
          </>
        }
      />
      {!!walls?.length && (
        <div className="mb-3 flex justify-center motion-reduce:hidden">
          <button
            type="button"
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-white/14 px-4 text-sm text-white/75 hover:border-[#9fe8d0]/45 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9fe8d0]"
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
            {paused ? '继续滚动留言' : '暂停滚动留言'}
          </button>
        </div>
      )}
      <div data-reveal className="w-full py-5 md:py-6">
        {walls?.length ? (
          <div className="relative h-[70vh] min-h-[560px] w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
            <div className="flex h-full w-full flex-col justify-between py-1">
              {wallRows.map((row, rowIndex) => {
                const { duration, reverse } = wallTrackConfig[rowIndex];
                const baseRow = padWallRow(row);
                const rowWalls = baseRow.length ? [...baseRow, ...baseRow] : [];

                return rowWalls.length ? (
                  <div key={`wall-row-${rowIndex}`} className="overflow-hidden">
                    <div
                      className="flex w-max items-stretch gap-3"
                      style={{
                        animation: `marquee ${duration}s linear infinite${reverse ? ' reverse' : ''}`,
                        animationPlayState: paused ? 'paused' : 'running',
                      }}
                    >
                      {rowWalls.map((wall, itemIndex) => (
                        <article key={`${wall.id}-${rowIndex}-${itemIndex}`} className="flex w-[min(300px,78vw)] shrink-0 items-start gap-2 px-1 py-1 text-sm md:w-[340px]">
                          <span className="shrink-0 text-xs font-semibold md:text-sm" style={{ color: wall.color || '#9fe8d0' }}>
                            {wall.name}
                          </span>
                          <span className="shrink-0 text-white/22">：</span>
                          <span className="line-clamp-3 min-w-0 flex-1 text-xs leading-relaxed text-white/68 md:text-sm">{wall.content}</span>
                        </article>
                      ))}
                    </div>
                  </div>
                ) : null;
              })}
            </div>
          </div>
        ) : (
          <article data-reveal className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5 text-sm text-white/58">
            {walls ? '暂无留言数据' : '正在加载留言…'}
          </article>
        )}
      </div>
    </section>
  );
}
