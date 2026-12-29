// --draft: a quick, rough render to judge movement and timing before the final one.
import path from 'node:path';
import { die } from './util.mjs';
import { parseNumberOpt } from './cli.mjs';

const MAX_FPS = 15;
const SCALE = 0.5;
const SKIPPED = ['blur', 'shutter', 'png', 'poster', 'gif', 'share'];

/**
 * The options of a draft of this render, and a line that says what is different. So that --draft can be added to any
 * final command, it overrides the options that make a render slow. The page keeps its size, so HTML text stays where it
 * is, and the video gets a name of its own: a draft never replaces a finished video.
 */
export function draftOptions(o) {
  const other = ['stills', 'check', 'serve'].find((k) => o[k] !== undefined);
  if (other) die(`--draft makes a quick video and does not go with --${other}`);
  if (o.out === true || (o.out !== undefined && !String(o.out).trim())) die('--out needs a file or folder path');
  const out = path.parse(String(o.out ?? (o.alpha ? 'out.webm' : 'out.mp4')));
  if (out.ext.toLowerCase() === '.png') die('--draft makes a video: --out must end in .mp4, .m4v, .mov or .webm');

  // Halved until it is low enough, so every frame of the draft is also a frame of the final video.
  let fps = parseNumberOpt(o.fps, 30, '--fps', { min: 0, exclusiveMin: true });
  while (fps > MAX_FPS) fps /= 2;
  const scale = Math.min(SCALE, parseNumberOpt(o.scale, 1, '--scale', { min: 0, exclusiveMin: true }));
  const name = out.name.endsWith('.draft') ? out.name : `${out.name}.draft`;
  const options = { ...o, fps: String(fps), scale: String(scale), out: path.join(out.dir, name + out.ext) };
  const skipped = SKIPPED.filter((k) => o[k] !== undefined);
  for (const k of skipped) delete options[k];
  const note = `Draft: ${fps} fps at ${scale}x resolution${skipped.length ? `, without ${skipped.map((k) => `--${k}`).join(', ')}` : ''}. Leave out --draft for the final video.`;
  return { options, note };
}
