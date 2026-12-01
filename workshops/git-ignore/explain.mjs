import { spawnSync } from 'node:child_process';

export function explainIgnore(directory, path) {
  const { stdout, status, error, stderr } = spawnSync('git', ['-C', directory, 'check-ignore', '--no-index', '-v', '-z', '--stdin'], {
    input: `${path}\0`, encoding: 'utf8', windowsHide: true,
  });
  if (error || ![0, 1].includes(status)) throw error ?? new Error(stderr.trim());
  if (!stdout) return { ignored: false };
  const [file, line, pattern] = stdout.split('\0');
  return { ignored: !pattern.startsWith('!'), file, line: Number(line), pattern };
}
