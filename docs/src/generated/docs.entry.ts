/* AUTO-GENERATED – DO NOT EDIT */
/* REGENERATE USING `pnpm prepare` */
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join, dirname as pathDirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getPackageJsonPath, getProjectRequire } from '@intlayer/config/utils';
import type { LocalesValues } from '@intlayer/types/module_augmentation';

// Robustly resolve the base directory of the @intlayer/docs package in both
// bundled environments (Next.js) and standalone CLIs (MCP via npx).
const currentDir =
  typeof __dirname !== 'undefined'
    ? __dirname
    : pathDirname(fileURLToPath(import.meta.url));

let baseDir: string;
try {
  // Prefer resolving from the location of this file (works for CLIs).
  const projectRequire = getProjectRequire(currentDir);
  const docEntryPath = projectRequire.resolve('@intlayer/docs');
  baseDir = getPackageJsonPath(docEntryPath).baseDir;
} catch {
  try {
    // Fallback: resolve from the consumer project (works for apps/bundlers).
    const projectRequire = getProjectRequire();
    const docEntryPath = projectRequire.resolve('@intlayer/docs');
    baseDir = getPackageJsonPath(docEntryPath).baseDir;
  } catch {
    // Last resort: walk up from currentDir (useful when executed inside @intlayer/docs).
    baseDir = getPackageJsonPath(currentDir).baseDir;
  }
}

const readLocale = (
  relativeAfterLocale: string,
  locale: LocalesValues
): Promise<string> => {
  const target1 = join(baseDir, `./docs/${locale}/${relativeAfterLocale}`);
  if (existsSync(target1)) {
    return readFile(target1, 'utf8');
  }
  const target2 = join(baseDir, `./docs/en/${relativeAfterLocale}`);
  if (existsSync(target2)) {
    return readFile(target2, 'utf8');
  }

  return Promise.reject(
    new Error(
      `[docs] File not found: ${relativeAfterLocale} - locale: ${locale} - path: ${target1} - path: ${target2}`
    )
  );
};

export const docsEntry = {
  './docs/en/interest_of_intlayer.md': {
    en: readLocale('interest_of_intlayer.md', 'en'),
    fr: readLocale('interest_of_intlayer.md', 'fr'),
  } as unknown as Record<LocalesValues, Promise<string>>,
  './docs/en/introduction.md': {
    en: readLocale('introduction.md', 'en'),
    fr: readLocale('introduction.md', 'fr'),
  } as unknown as Record<LocalesValues, Promise<string>>,
  './docs/en/roadmap.md': {
    en: readLocale('roadmap.md', 'en'),
    fr: readLocale('roadmap.md', 'fr'),
  } as unknown as Record<LocalesValues, Promise<string>>,
} as const;
