// Self-test: where the finished video ends up. Run all files with: node scripts/selftest.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { sharePlan, writeShare } from '../lib/encode.mjs';
import { capture } from '../lib/chrome.mjs';
import { draftOptions } from '../lib/draft.mjs';
import { estimateLine, estimateSeconds, roughTime, trialCount } from '../lib/estimate.mjs';
import { makeWorkDir, placeVideo } from '../lib/util.mjs';
import { probe, qaJson, run, SIZE, smoke, tmp, workFolders, writeScene } from './helpers.mjs';

test('placeVideo replaces the old video, and keeps the new one when the old one cannot be replaced', async () => {
  const dir = path.join(tmp, 'place'), at = (f) => path.join(dir, f), quick = { tries: 2, waitMs: 1 };
  fs.mkdirSync(dir);
  const make = (text) => { fs.writeFileSync(at('part.mp4'), text); return at('part.mp4'); };
  fs.writeFileSync(at('a.mp4'), 'old');
  assert.equal(await placeVideo(make('new'), at('a.mp4'), quick), at('a.mp4'));
  assert.equal(fs.readFileSync(at('a.mp4'), 'utf8'), 'new');
  // A folder with the video's name cannot be replaced on any system, as a file that a player has open on Windows.
  fs.mkdirSync(at('b.mp4'));
  assert.equal(await placeVideo(make('one'), at('b.mp4'), quick), at('b.new.mp4'));
  assert.equal(await placeVideo(make('two'), at('b.mp4'), quick), at('b.new-2.mp4'));
  assert.equal(fs.readFileSync(at('b.new.mp4'), 'utf8'), 'one');
  await assert.rejects(placeVideo(at('missing.mp4'), at('c.mp4'), quick), /ENOENT/);
});

test('--draft overrides the slow options, keeps the others and gives the video a name of its own', () => {
  const { options, note } = draftOptions({ _: ['a.html'], draft: true, fps: '60', scale: '2', blur: '8', gif: true, poster: true, size: '4k', audio: 'a.mp3', out: 'out/film.webm' });
  assert.deepEqual(options, { _: ['a.html'], draft: true, fps: '15', scale: '0.5', size: '4k', audio: 'a.mp3', out: path.join('out', 'film.draft.webm') });
  assert.match(note, /15 fps at 0\.5x.*without --blur, --poster, --gif/);
  const draft = (o) => draftOptions({ _: [], ...o }).options;
  assert.deepEqual([undefined, '24', '25', '10'].map((fps) => draft({ fps }).fps), ['15', '12', '12.5', '10']);
  assert.equal(draft({ scale: '0.25' }).scale, '0.25');
  assert.equal(draft({}).out, 'out.draft.mp4');
  assert.equal(draft({ alpha: true }).out, 'out.draft.webm');
  assert.equal(draft({ out: 'film.draft.mp4' }).out, 'film.draft.mp4');
  assert.throws(() => draft({ stills: '0,1' }), /does not go with --stills/);
  assert.throws(() => draft({ out: 'f_%05d.png' }), /--draft makes a video/);
  assert.throws(() => draft({ fps: 'x' }), /--fps must be a finite number/);
});

test('--draft renders at the full size with fewer frames, and leaves the finished video alone', () => {
  const out = path.join(tmp, 'film.mp4');
  fs.writeFileSync(out, 'finished');
  const r = run([smoke, '--draft', '--out', out, '--width', '640', '--height', '360', '--duration', '1', '--scale', '2', '--blur', '4', '--gif']);
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /captured at 0\.5x\), 15 fps/);
  const { video } = probe(path.join(tmp, 'film.draft.mp4'));
  assert.deepEqual([video.width, video.height, video.r_frame_rate, Number(video.nb_read_frames)], [640, 360, '15/1', 15]);
  assert.equal(fs.readFileSync(out, 'utf8'), 'finished');
  assert.deepEqual(fs.readdirSync(tmp).filter((f) => f.startsWith('film.')).sort(), ['film.draft.mp4', 'film.mp4']);
});

test('the time estimate takes a few trial frames across the video, and none for a short render', async () => {
  assert.deepEqual([30, 59, 60, 119, 120, 9000].map(trialCount), [0, 0, 2, 3, 4, 4]);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const seen = [];
  // One frame of each moment is slow, the first or the second, and must not count.
  const grab = async (t) => { seen.push(+t.toFixed(2)); await wait([1, 4, 5, 8].includes(seen.length) ? 200 : 20); };
  const s = await estimateSeconds([{ grab, from: 0, to: 4 }], 120, 0.1);
  assert.deepEqual(seen, [0.5, 0.6, 3.5, 3.6, 1.5, 1.6, 2.5, 2.6]);
  assert.ok(s >= 120 * 0.015 && s < 120 * 0.12, `${s} s`);
  assert.equal(await estimateSeconds([{ grab: assert.fail, from: 0, to: 1 }], 30, 0.1), null);
  // The video is ready when the slowest worker is.
  const slow = await estimateSeconds([{ grab: () => wait(5), from: 0, to: 2 }, { grab: () => wait(60), from: 2, to: 4 }], 60, 0.1);
  assert.ok(slow >= 60 * 0.055, `${slow} s`);
  assert.deepEqual([0.2, 7.6, 12, 34, 57, 58, 150, 830, 3580, 5400].map(roughTime), ['1 s', '8 s', '10 s', '35 s', '55 s', '1 min', '2.5 min', '14 min', '1 h', '1.5 h']);
  assert.equal(estimateLine(34), 'Estimate: about 35 s for the frames');
  assert.match(estimateLine(300), /about 5 min for the frames \(--draft/);
  assert.doesNotMatch(estimateLine(300, { draft: true }), /--draft/);
});

test('a render says how long it will take before it starts, and the trial frames are not in the video', () => {
  const out = path.join(tmp, 'estimate.mp4');
  const r = run([smoke, '--out', out, ...SIZE, '--duration', '2']);
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /Rendering 60 frames[^\n]*\n(?:[^\n]*\n)?Estimate: about [\d.]+ (?:s|min) for the frames\r?\n/);
  assert.equal(Number(probe(out).video.nb_read_frames), 60);
  assert.doesNotMatch(run([smoke, '--out', out, ...SIZE, '--duration', '1']).out, /Estimate/);
});

test('a video that cannot be replaced is not lost: it is saved next to it, checked, and the command fails', () => {
  const out = path.join(tmp, 'busy.mp4'), saved = path.join(tmp, 'busy.new.mp4');
  fs.mkdirSync(out);
  const r = run([smoke, '--out', out, ...SIZE, '--duration', '0.5', '--qa']);
  assert.equal(r.code, 1, r.out);
  assert.match(r.out, /could not replace .*busy\.mp4.*saved as .*busy\.new\.mp4/);
  assert.equal(Number(probe(saved).video.nb_read_frames), 15);
  assert.equal(qaJson(`${out}.qa.json`).file, saved);
  assert.deepEqual(workFolders(out), []);
});

test('an error in the middle of a render ends the command and leaves nothing behind', () => {
  const scene = writeScene('breaks-later', '<!doctype html><script>window.__duration = 2; window.seek = (t) => { if (t > 0.5) throw new Error("boom"); }; window.__ready = true;</script>');
  const out = path.join(tmp, 'breaks.mp4');
  const r = run([scene, '--out', out, ...SIZE, '--workers', '2'], { timeout: 90000 });
  assert.equal(r.code, 1, `exit code ${r.code} (null: still running after 90 s)\n${r.out}`);
  assert.match(r.out, /boom/);
  assert.ok(!fs.existsSync(out));
  assert.deepEqual(workFolders(out), []);
});

test('a render never touches a folder the user has at <out>.work, also when the scene breaks', () => {
  const broken = writeScene('breaks-at-once', '<!doctype html><script>throw new Error("boom");</script>');
  for (const [name, args, code] of [['kept-ok', [smoke, '--duration', '0.2'], 0], ['kept-broken', [broken], 1]]) {
    const out = path.join(tmp, `${name}.mp4`), mine = path.join(`${out}.work`, 'keep.txt');
    fs.mkdirSync(`${out}.work`);
    fs.writeFileSync(mine, 'mine');
    const r = run([...args, '--out', out, ...SIZE]);
    assert.equal(r.code, code, r.out);
    assert.equal(fs.readFileSync(mine, 'utf8'), 'mine', name);
    assert.deepEqual(workFolders(out), [`${name}.mp4.work`], 'only the user\'s folder is left');
  }
});

test('makeWorkDir gives every render its own folder, and makes the folder of the video', () => {
  const out = path.join(tmp, 'new folder', 'a.mp4');
  const [a, b] = [makeWorkDir(out), makeWorkDir(out)];
  assert.notEqual(a, b);
  assert.deepEqual([a, b].map((d) => path.dirname(d)), [path.dirname(out), path.dirname(out)]);
  assert.deepEqual([a, b].flatMap((d) => fs.readdirSync(d)), []);
});

test('a screenshot that Chrome refuses once is taken again; other errors are not repeated', async () => {
  const chrome = (...answers) => { let n = 0; return Object.assign(async () => { const a = answers[Math.min(n, answers.length - 1)]; n++; if (a instanceof Error) throw a; return { data: a }; }, { calls: () => n }); };
  const refused = new Error('Unable to capture screenshot'), quick = { waitMs: 1 };
  const once = chrome(refused, Buffer.from('ok').toString('base64'));
  assert.equal(String(await capture(once, {}, 'late', quick)), 'ok');
  const never = chrome(refused);
  await assert.rejects(capture(never, {}, 'late', quick), /Unable to capture/);
  assert.equal(never.calls(), 3);
  const closed = chrome(new Error('DevTools connection closed'));
  await assert.rejects(capture(closed, {}, 'late', quick), /closed/);
  assert.equal(closed.calls(), 1);
});

test('--share: bit rates and picture size for a file size', () => {
  const hd = { width: 1920, height: 1080, fps: 30 };
  assert.deepEqual(sharePlan({ maxMB: 10, seconds: 10, sound: true, ...hd }), { videoKbps: 7552, soundKbps: 128, width: 1920, height: 1080 });
  const long = sharePlan({ maxMB: 10, seconds: 60, sound: true, ...hd });
  assert.ok(long.width < 1920 && long.width % 2 === 0 && long.height % 2 === 0, 'a long video gets a smaller picture');
  assert.ok((long.videoKbps + long.soundKbps) * 60 <= 10 * 8000);
  assert.throws(() => sharePlan({ maxMB: 0.5, seconds: 60, sound: true, ...hd }), /do not fit into 0\.5 MB.*allow at least [\d.]+ MB/);
  // The size the message asks for is accepted.
  assert.ok(sharePlan({ maxMB: 0.9, seconds: 60, sound: true, ...hd }).videoKbps >= 80);
});

test('--share keeps noisy pictures under the size, with their sound, and copies a video that fits', () => {
  const big = path.join(tmp, 'big.mp4'), copy = path.join(tmp, 'big.share.mp4');
  const made = spawnSync('ffmpeg', ['-y', '-v', 'error', '-f', 'lavfi', '-i', 'nullsrc=s=640x360:r=30:d=3,geq=random(1)*255:128:128', '-f', 'lavfi', '-i', 'sine=d=3', '-c:v', 'libx264', '-preset', 'ultrafast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', big], { encoding: 'utf8' });
  assert.equal(made.status, 0, made.stderr);
  const video = { seconds: 3, width: 640, height: 360, fps: 30, sound: true };
  assert.ok(fs.statSync(big).size > 1e6);
  writeShare(big, copy, { ...video, maxMB: 1 });
  assert.ok(fs.statSync(copy).size <= 1e6, `${fs.statSync(copy).size} bytes`);
  assert.equal(Number(probe(copy).video.nb_read_frames), 90);
  assert.equal(probe(copy).audio.codec_name, 'aac');
  writeShare(big, copy, { ...video, maxMB: 500 });
  assert.ok(fs.readFileSync(copy).equals(fs.readFileSync(big)));
});

test('--share on a render: the copy, and an impossible size is refused before rendering', () => {
  const out = path.join(tmp, 'shared.mp4');
  const r = run([smoke, '--out', out, ...SIZE, '--duration', '0.5', '--share']);
  assert.equal(r.code, 0, r.out);
  assert.equal(Number(probe(path.join(tmp, 'shared.share.mp4')).video.nb_read_frames), 15);
  const small = run([smoke, '--out', path.join(tmp, 'never.mp4'), ...SIZE, '--duration', '60', '--share', '0.1']);
  assert.equal(small.code, 1);
  assert.match(small.out, /--share 0\.1: 60 s do not fit/);
  assert.ok(!fs.existsSync(path.join(tmp, 'never.mp4')));
  assert.match(run([smoke, '--out', path.join(tmp, 'a.webm'), '--alpha', '--share']).out, /--share writes an MP4/);
  assert.match(run([smoke, '--stills', '0', '--share']).out, /--share works with a video render/);
});
