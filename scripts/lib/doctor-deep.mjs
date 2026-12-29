// --doctor --deep: starts the tools that --doctor only finds, with one small job each.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { capture, openSession } from './chrome.mjs';

const PAGE = { width: 320, height: 180, scale: 1 };

/** Starts Chrome, asks it for WebGL and takes a screenshot. Returns [ok, label, detail] rows. `open` is there for the self-test. */
export async function checkChrome(chromePath, open = openSession) {
  const rows = [];
  const attempt = async (software) => {
    const session = await open(chromePath, { ...PAGE, software, children: new Set(), probeGl: true });
    try {
      return { gl: session.gl, png: await capture(session.S, { format: 'png' }, 'the screenshot took longer than 60 s') };
    } finally { await session.close(); }
  };
  let result;
  try {
    result = await attempt(false);
  } catch (e) {
    rows.push([false, 'Chrome starts', `${e.message}. Open ${chromePath} by hand once, update or reinstall it, or set CHROME_PATH to another Chrome or Edge`]);
    return rows;
  }
  rows.push([true, 'Chrome starts', `it answered and took a screenshot (${result.png.length} bytes)`]);
  if (result.gl) {
    rows.push([true, 'WebGL', result.gl]);
    return rows;
  }
  // The renderer falls back to software in the same way (--gl auto).
  const software = await attempt(true).catch(() => null);
  rows.push(software?.gl
    ? [true, 'WebGL', `${software.gl}: software only, so renders are slow. Updating the graphics driver may help`]
    : [false, 'WebGL', 'not available, not even in software. Update Chrome and the graphics driver']);
  return rows;
}

/** Encodes ten frames to an MP4 and counts them. */
export function checkEncode() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'c3v-doctor-'));
  try {
    const file = path.join(dir, 'test.mp4'), quiet = { encoding: 'utf8', timeout: 60000 };
    const made = spawnSync('ffmpeg', ['-v', 'error', '-nostdin', '-f', 'lavfi', '-i', 'testsrc=s=320x180:r=10:d=1', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', file], quiet);
    const why = (r, name) => r.error?.message || r.stderr?.trim().split('\n').at(-1) || `${name} ended with code ${r.status}`;
    if (made.status !== 0) return [false, 'Video encoding', `${why(made, 'ffmpeg')}. Reinstall a full FFmpeg build`];
    const read = spawnSync('ffprobe', ['-v', 'error', '-count_frames', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_frames', '-of', 'csv=p=0', file], quiet);
    const frames = Number.parseInt(read.stdout, 10);
    if (read.status !== 0 || frames !== 10) return [false, 'Video encoding', `the test video could not be read back (${read.status === 0 ? `${frames} of 10 frames` : why(read, 'ffprobe')}). Reinstall a full FFmpeg build`];
    return [true, 'Video encoding', 'a 10-frame H.264 test video was written and read back'];
  } finally { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); }
}

/** Runs both checks, prints them like --doctor and returns whether they passed. */
export async function runDeepChecks(chromePath) {
  console.log('\nStarting the tools (a few seconds)...');
  const rows = [...await checkChrome(chromePath), checkEncode()];
  for (const [ok, label, detail] of rows) console.log(`${ok ? 'OK' : 'FAILED'}  ${label} — ${detail}`);
  const passed = rows.every(([ok]) => ok);
  console.log(passed ? '\nEverything works: this computer can render videos.' : '\nFix what is marked FAILED, then run --doctor --deep again.');
  return passed;
}
