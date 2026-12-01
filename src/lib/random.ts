/**
 * Numbers that look random but are the same on every build, so a drawing made from them (the stars of
 * the first screen, the swarm behind a game's title) does not change from one build to the next.
 * Returns a function that gives the next number in [0, 1).
 */
export function seeded(seed: number): () => number {
  // mulberry32
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let n = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    n = (n + Math.imul(n ^ (n >>> 7), 61 | n)) ^ n;
    return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
  };
}
