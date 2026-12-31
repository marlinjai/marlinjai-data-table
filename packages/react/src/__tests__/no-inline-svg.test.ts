import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Interface icons come from lucide-react only (the Lumitra icon rule). Any
// inline <svg>, createElement('svg') or viewBox in the package source is a
// hand-drawn icon and fails here. Nothing is allow-listed.
const SRC = join(process.cwd(), 'src');
const FORBIDDEN = /<svg\b|createElement\(\s*['"]svg['"]|\bviewBox\b|dangerouslySetInnerHTML/;

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === '__tests__' ? [] : sourceFiles(path);
    return /\.(ts|tsx)$/.test(name) && !/\.test\./.test(name) ? [path] : [];
  });
}

describe('interface icons', () => {
  it('uses no inline svg outside lucide-react', () => {
    const offenders = sourceFiles(SRC).filter((file) => FORBIDDEN.test(readFileSync(file, 'utf8')));
    expect(offenders).toEqual([]);
  });

  it('gives every lucide icon flexShrink: 0 so a flex button cannot squeeze it', () => {
    const offenders: string[] = [];
    for (const file of sourceFiles(SRC)) {
      const text = readFileSync(file, 'utf8');
      const imported = /import \{([^}]*)\} from 'lucide-react'/.exec(text);
      if (!imported) continue;
      // The check reads the tag names; an alias or a second import would hide an icon from it.
      if (/ as /.test(imported[1]) || text.split("from 'lucide-react'").length > 2) {
        offenders.push(`${file}: alias or second lucide-react import`);
        continue;
      }
      const names = imported[1]
        .split(',')
        .map((n: string) => n.trim())
        .filter((n: string) => n && !n.startsWith('type '));
      for (const tag of ['Icon', 'option.Icon', ...names]) {
        const escaped = tag.replace('.', '\\.');
        const elements = text.match(new RegExp(`<${escaped}\\b[^]*?/>`, 'g')) ?? [];
        for (const element of elements) {
          if (!element.includes('flexShrink')) offenders.push(`${file}: <${tag}>`);
        }
      }
    }
    expect(offenders).toEqual([]);
  });
});
