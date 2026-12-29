// How long a render will take, from a few trial frames taken before it starts.

const MOST = 4; // moments per Chrome
const SHARE = 30; // at most one moment for this many frames: with two frames each, the trials add 7% at most
const BUDGET_MS = 3000; // where a frame takes seconds, two moments are enough
const REST = 1.1; // the encoder, and the frames that are slower than the faster one of two

/** Moments to try for a Chrome that will capture this many; 0 when the render is too short for an estimate. */
export const trialCount = (captures) => {
  const n = Math.min(MOST, Math.floor(captures / SHARE));
  return n < 2 ? 0 : n;
};

/**
 * Seconds that `perWorker` captures will take, or null when there are too few to bother. Every worker takes its trials
 * at the same time as the others, spread over its own part of the video: scenes get heavier and lighter, and parallel
 * Chromes slow each other down. Of the two frames of a moment the faster one counts: now and then a single frame takes
 * 300-500 ms instead of 80 (a shader is compiled, the computer is busy), and one of those would double the estimate.
 * blocks: [{ grab(t), from, to }], one per worker, times in seconds; step: seconds between two frames.
 */
export async function estimateSeconds(blocks, perWorker, step) {
  const count = trialCount(perWorker);
  if (!count) return null;
  const means = await Promise.all(blocks.map(async ({ grab, from, to }) => {
    const start = performance.now();
    let n = 0, timed = 0;
    while (n < count && (n < 2 || performance.now() - start < BUDGET_MS)) {
      // The middle of the first part, then of the last, then those between, so that stopping early still covers both ends.
      const part = n === 0 ? 0 : n === 1 ? count - 1 : n - 1;
      const t = from + ((to - from) * (part + 0.5)) / count;
      const first = performance.now();
      await grab(t);
      const second = performance.now();
      await grab(t + step);
      timed += Math.min(second - first, performance.now() - second);
      n++;
    }
    return timed / n;
  }));
  return (Math.max(...means) * perWorker * REST) / 1000;
}

/** A time as rough as the estimate is: "8 s", "35 s", "2.5 min", "14 min", "1.5 h". */
export function roughTime(seconds) {
  if (seconds < 10) return `${Math.max(1, Math.round(seconds))} s`;
  if (seconds < 57.5) return `${Math.round(seconds / 5) * 5} s`;
  const minutes = seconds / 60;
  if (minutes < 9.75) return `${Math.round(minutes * 2) / 2} min`;
  if (minutes < 59.5) return `${Math.round(minutes)} min`;
  return `${Math.round(minutes / 30) / 2} h`;
}

/** The line printed before the first frame. From a minute on it names --draft, unless this is one. */
export const estimateLine = (seconds, { draft = false } = {}) =>
  `Estimate: about ${roughTime(seconds)} for the frames${seconds >= 60 && !draft ? ' (--draft makes a quick, rough version)' : ''}`;
