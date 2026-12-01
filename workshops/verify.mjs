import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { markdownOutline } from './markdown/outline.mjs';
import { explainIgnore } from './git-ignore/explain.mjs';
import { detectSilence } from './ffmpeg-silence/detect.mjs';

const fixture = relative => readFileSync(new URL(relative, import.meta.url));

test('Markdown outline sends repeated Deploy titles to three distinct anchors', () => {
  const headings = markdownOutline(fixture('./markdown/README.md').toString());
  assert.deepEqual(headings.filter(item => item.title === 'Deploy').map(item => item.id), ['deploy', 'deploy-1', 'deploy-2']);
  assert.deepEqual(markdownOutline('## Deploy\n```md\n## Hidden\n```\n## Deploy').map(item => item.id), ['deploy', 'deploy-1']);
});

test('real Git reports that ignoring the parent defeats the exception', () => {
  const repository = mkdtempSync(join(tmpdir(), 'reacloud-git-'));
  try {
    execFileSync('git', ['init', '-q', repository]);
    mkdirSync(join(repository, 'dist'));
    writeFileSync(join(repository, 'dist', 'report.html'), '<p>Release completed.</p>');
    writeFileSync(join(repository, 'dist', 'log.txt'), 'Build log');
    const config = join(repository, '.gitignore');
    writeFileSync(config, fixture('./git-ignore/ignored-parent.txt'));
    assert.deepEqual(explainIgnore(repository, 'dist/report.html'), { ignored: true, file: '.gitignore', line: 1, pattern: 'dist/' });
    writeFileSync(config, fixture('./git-ignore/keep-report.txt'));
    assert.deepEqual(explainIgnore(repository, 'dist/report.html'), { ignored: false, file: '.gitignore', line: 2, pattern: '!dist/report.html' });
    assert.equal(explainIgnore(repository, 'dist/log.txt').ignored, true);
  } finally {
    rmSync(repository, { recursive: true, force: true });
  }
});

const expected = [[0.65, 1.35], [2.05, 2.7]];
test('the WAV cut list keeps both long gaps and ignores the short pause', () => {
  assert.deepEqual(detectSilence(fixture('./ffmpeg-silence/sample.wav')), expected);
  assert.deepEqual(detectSilence(fixture('./ffmpeg-silence/sample.wav'), { minimumSeconds: 0.75 }), []);
});

test('FFmpeg independently returns the same start and end times', { skip: process.env.VERIFY_WITH_FFMPEG !== '1' }, () => {
  const wav = fileURLToPath(new URL('./ffmpeg-silence/sample.wav', import.meta.url));
  const { status, stderr } = spawnSync('ffmpeg', ['-nostdin', '-hide_banner', '-i', wav, '-af', 'silencedetect=noise=-40dB:d=0.4', '-f', 'null', '-'], { encoding: 'utf8' });
  assert.equal(status, 0, stderr);
  const matches = [...stderr.matchAll(/silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g)];
  assert.deepEqual(matches.map(match => [Number(match[1]), Number(match[2])]), expected);
});
