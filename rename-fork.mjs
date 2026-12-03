// dsh-skills-hub fork rename pass: mechanical, ordered, no-op-safe.
// Turns the cloned @weibaohui/skills-management tree into an independent
// dsh-skills-hub plugin (own id, routes, provider name, trash dir, state file).
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const files = [
  'src/index.js',
  'client/index.js',
  'client/bundle.js',
  'client/hooks/index.ts',
  'client/hooks/useSkillCatalog.ts',
  'client/hooks/useSkillDetail.ts',
  'client/hooks/useSkillInstall.ts',
  'client/components/skills/helpers.ts',
];

// Ordered replacement table. Order matters:
//   1. exact package-name refs first (never collide with dsh-plugin-kit),
//   2. then the bare 'skills-management' token everywhere else,
//   3. provider-name default,
//   4. market sync state file name (unique vs the original plugin).
const table = [
  ['@weibaohui/skills-management', 'dsh-skills-hub'],
  ['skills-management', 'skills-hub'],
  ['ntd-skills', 'ntd-skills-hub'],
  ['skills-market-sync.json', 'skills-hub-market-sync.json'],
];

let total = 0;
for (const rel of files) {
  const file = join(root, rel);
  let text;
  try {
    text = readFileSync(file, 'utf8');
  } catch {
    console.log(`SKIP ${rel} (missing)`);
    continue;
  }
  const before = text;
  for (const [from, to] of table) {
    text = text.split(from).join(to);
  }
  if (text !== before) {
    writeFileSync(file, text);
    const count = before.split('\n').length;
    console.log(`RENAMED ${rel} (${count} lines)`);
    total++;
  } else {
    console.log(`UNCHANGED ${rel}`);
  }
}
console.log(`done: ${total} files touched`);