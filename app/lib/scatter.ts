import type { Photo } from "./content";

export type Placement = {
  width: number;
  left: number;
  top: number;
  mobileWidth: number;
  mobileLeft: number;
};

const columnGap = 2;
const minimumClearance = 5;

function seededRandom(seed: string) {
  let state = 0;
  for (const character of seed) state = (Math.imul(state, 31) + character.charCodeAt(0)) | 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

function between(random: () => number, min: number, max: number) {
  return min + random() * (max - min);
}

export function scatter(photos: Photo[], seed: string): Placement[] {
  const random = seededRandom(seed);
  const startOnRight = random() > 0.5;
  const heights: number[] = [];
  const pulls: number[] = [];

  return photos.map((photo, index) => {
    const landscape = photo.width > photo.height;
    const width = landscape ? between(random, 40, 48) : between(random, 28, 40);
    const onRight = index % 2 === 1 ? !startOnRight : startOnRight;
    const room = 50 - columnGap / 2 - width;
    const left = onRight ? 50 + columnGap / 2 + between(random, 0, room) : between(random, 0, room);
    const height = (width * photo.height) / photo.width;

    let pull = 0;
    if (index > 0) {
      const previousHeight = heights[index - 1];
      const previousPull = pulls[index - 1];
      const ceiling = Math.min(previousHeight * 0.7, previousHeight - previousPull - minimumClearance);
      pull = Math.max(-8, Math.min(ceiling, between(random, -0.1, 0.6) * previousHeight));
    }

    heights.push(height);
    pulls.push(pull);

    const mobileWidth = landscape ? 100 : between(random, 74, 92);
    const mobileLeft = index % 2 === 1 ? 100 - mobileWidth : 0;

    return {
      width,
      left,
      top: index === 0 ? 0 : -pull,
      mobileWidth,
      mobileLeft,
    };
  });
}
